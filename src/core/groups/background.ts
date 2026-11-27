/**
 * 分组功能的后台部分：应答内容脚本读取存储库列表（令牌只在后台读取、使用）。
 * 由 entrypoints/background.ts 调用一次 registerGroupsBackground() 接入；监听只处理 ghp:groups- 消息
 */
import { browser, type Browser } from 'wxt/browser'
import { readGroupsToken } from './config'
import { isGroupsRequest, type GroupsRequest, type ReposResponse } from './messages'
import { createRepoApi, RepoFetchError, type PageKind, type RepoError, type RepoFetch, type RepoList } from './repos'
import type { RepoSummary } from './tree'

/** 列表缓存的有效期：期间再打开页面直接用缓存（页面会在后台再取一次比对） */
export const REPO_CACHE_TTL_MS = 5 * 60 * 1000

interface CachedList {
  readonly repos: RepoSummary[]
  readonly fetchedAt: number
  readonly login: string | null
}

export interface RepoCacheStore {
  get(key: string): Promise<CachedList | undefined>
  set(key: string, value: CachedList): Promise<void>
}

export interface ReposServiceDeps {
  readonly token: () => Promise<string>
  readonly fetch: RepoFetch
  readonly now: () => number
  readonly cache: RepoCacheStore
}

export interface ReposService {
  list(owner: string, kind: PageKind, force: boolean): Promise<ReposResponse>
}

/** 令牌的短标识（缓存键用，换令牌后不用旧缓存）：不可逆，不含令牌本身 */
async function tokenTag(token: string): Promise<string> {
  if (!token) return 'anon'
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token))
  return [...new Uint8Array(digest).slice(0, 6)].map(b => b.toString(16).padStart(2, '0')).join('')
}

function toRepoError(error: unknown): RepoError {
  if (error instanceof RepoFetchError) return error.info
  return { kind: 'other', status: 0, message: error instanceof Error ? error.message : String(error) }
}

export function createReposService(deps: ReposServiceDeps): ReposService {
  return {
    async list(owner, kind, force) {
      try {
        const token = await deps.token()
        const tag = await tokenTag(token)
        const key = `${tag}.${kind}.${owner.toLowerCase()}`
        const cached = await deps.cache.get(key)
        if (!force && cached && deps.now() - cached.fetchedAt < REPO_CACHE_TTL_MS) {
          const data: RepoList = {
            owner,
            repos: cached.repos,
            fetchedAt: cached.fetchedAt,
            fromCache: true,
            authenticated: token !== '',
            login: cached.login
          }
          return { ok: true, data }
        }
        const api = createRepoApi({ token, fetch: deps.fetch })
        const loginKey = `${tag}.login`
        let login: string | null = null
        if (token) {
          login = (await deps.cache.get(loginKey))?.login ?? null
          if (login === null) {
            login = await api.whoami()
            await deps.cache.set(loginKey, { repos: [], fetchedAt: deps.now(), login })
          }
        }
        const repos = await api.listRepos(owner, kind, login)
        const fetchedAt = deps.now()
        await deps.cache.set(key, { repos, fetchedAt, login })
        return { ok: true, data: { owner, repos, fetchedAt, fromCache: false, authenticated: token !== '', login } }
      } catch (error) {
        return { ok: false, error: toRepoError(error) }
      }
    }
  }
}

/** 会话存储（浏览器关闭即清空）；不支持时退回内存 */
function sessionCache(): RepoCacheStore {
  const memory = new Map<string, CachedList>()
  const area = (browser.storage as { session?: Browser.storage.StorageArea } | undefined)?.session
  const prefix = 'ghp.grp.repos.'
  return {
    async get(key) {
      if (!area) return memory.get(key)
      try {
        const value = (await area.get(prefix + key))[prefix + key] as CachedList | undefined
        return value && Array.isArray(value.repos) && typeof value.fetchedAt === 'number' ? value : undefined
      } catch {
        return memory.get(key)
      }
    },
    async set(key, value) {
      memory.set(key, value)
      if (!area) return
      try {
        await area.set({ [prefix + key]: value })
      } catch {
        // 会话存储写满时只用内存
      }
    }
  }
}

/** 消息来自本扩展在 github.com 标签页里的内容脚本 */
function fromGitHubTab(sender: Browser.runtime.MessageSender): boolean {
  if (sender.id !== browser.runtime.id || sender.tab === undefined) return false
  try {
    return new URL(sender.url ?? '').hostname === 'github.com'
  } catch {
    return false
  }
}

let registered = false

/** 在后台注册分组功能的消息监听（须在后台脚本顶层同步调用） */
export function registerGroupsBackground(): void {
  if (registered) return
  registered = true
  const service = createReposService({
    token: readGroupsToken,
    fetch: (url, init) => fetch(url, init),
    now: () => Date.now(),
    cache: sessionCache()
  })
  browser.runtime.onMessage.addListener((message: unknown, sender: Browser.runtime.MessageSender, sendResponse) => {
    if (!isGroupsRequest(message) || !fromGitHubTab(sender)) return undefined
    const request: GroupsRequest = message
    if (request.type === 'ghp:groups-options') {
      void browser.tabs.create({ url: browser.runtime.getURL('/options.html#groups') }).catch(() => browser.runtime.openOptionsPage())
      sendResponse({ ok: true })
      return undefined
    }
    service
      .list(request.owner, request.kind, request.force === true)
      .then(sendResponse, (error: unknown) => sendResponse({ ok: false, error: toRepoError(error) }))
    return true
  })
}
