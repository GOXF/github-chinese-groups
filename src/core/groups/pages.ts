/**
 * 支持的页面：个人主页的存储库标签页（/<用户>?tab=repositories）与组织的存储库页（/orgs/<组织>/repositories）。
 * 只有这里知道 GitHub 的 DOM 与导航方式。移植自 hash7ff/github-repository-groups（MIT）的 src/content/pages/*
 */
import type { PageKind } from './repos'

export interface PageContext {
  readonly owner: string
  readonly kind: PageKind
}

export interface PageAdapter {
  readonly kind: PageKind
  /** 地址对应的所有者；不是本适配器处理的页面时为 null */
  detect(href: string): PageContext | null
  /**
   * 分组视图插在其前面、分组视图显示时隐藏的元素；页面还没渲染出来时为 null。
   * React 页面每次渲染都会换掉它：每次重新取，不要保留
   */
  anchor(doc: Document): HTMLElement | null
  /** 恢复 GitHub 原来的列表 */
  restore(doc: Document): void
  /** 要观察变化的子树；null 时只观察 body 的直接子节点 */
  observeTarget(doc: Document): Element | null
}

const USER_ANCHOR_ID = 'user-repositories-list'

export function detectUserRepositoriesPage(href: string): PageContext | null {
  let url: URL
  try {
    url = new URL(href)
  } catch {
    return null
  }
  if (url.hostname !== 'github.com') return null
  const segments = url.pathname.split('/').filter(Boolean)
  if (segments.length !== 1 || url.searchParams.get('tab') !== 'repositories') return null
  const owner = segments[0]
  if (!owner || owner.startsWith('@') || !/^[A-Za-z0-9-]{1,39}$/.test(owner)) return null
  return { owner, kind: 'user' }
}

export function detectOrgRepositoriesPage(href: string): PageContext | null {
  let url: URL
  try {
    url = new URL(href)
  } catch {
    return null
  }
  if (url.hostname !== 'github.com') return null
  const segments = url.pathname.split('/').filter(Boolean)
  if (segments.length !== 3 || segments[0] !== 'orgs' || segments[2] !== 'repositories') return null
  const owner = segments[1]
  return owner && /^[A-Za-z0-9-]{1,39}$/.test(owner) ? { owner, kind: 'org' } : null
}

export const userProfileAdapter: PageAdapter = {
  kind: 'user',
  detect: detectUserRepositoriesPage,
  anchor: doc => doc.getElementById(USER_ANCHOR_ID),
  restore(doc) {
    const el = doc.getElementById(USER_ANCHOR_ID)
    if (el) el.hidden = false
  },
  observeTarget: doc => doc.querySelector('turbo-frame#user-profile-frame')
}

/**
 * 组织页（React）：列表外框 div[data-listview-repos-list] 带存储库数与密度切换；挂在外框上，
 * 分组视图在 GitHub 的边框之外，隐藏时边框一起隐藏。找不到时依次退到列表容器、屏幕阅读器标题所在的块
 */
function orgListContainer(doc: Document): HTMLElement | null {
  const box = doc.querySelector<HTMLElement>('[data-listview-repos-list]')
  if (box) return box
  const byId = doc.querySelector<HTMLElement>('[id$="-list-view-container"]')
  if (byId) return byId
  for (const h of doc.querySelectorAll('h2')) {
    // 汉化后标题可能已是中文
    const text = h.textContent?.trim()
    if (text === 'Repositories list' || text === '存储库列表' || text === '儲存庫清單') {
      const parent = h.closest<HTMLElement>('div')
      if (parent) return parent
    }
  }
  return null
}

export const orgReposAdapter: PageAdapter = {
  kind: 'org',
  detect: detectOrgRepositoriesPage,
  anchor: orgListContainer,
  restore(doc) {
    const el = orgListContainer(doc)
    if (el) el.hidden = false
  },
  observeTarget: doc => doc.querySelector('main')
}

export const ADAPTERS: readonly PageAdapter[] = [userProfileAdapter, orgReposAdapter]

export function pickAdapter(href: string): { adapter: PageAdapter; ctx: PageContext } | null {
  for (const adapter of ADAPTERS) {
    const ctx = adapter.detect(href)
    if (ctx) return { adapter, ctx }
  }
  return null
}

/** 当前登录 GitHub 的帐户（页面的 meta[name=user-login]）；未登录时为 null */
export function signedInLogin(doc: Document): string | null {
  const login = doc.querySelector<HTMLMetaElement>('meta[name="user-login"]')?.content?.trim()
  return login ? login : null
}
