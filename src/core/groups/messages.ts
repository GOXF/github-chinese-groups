/**
 * 分组功能的内容脚本 → 后台消息。类型以 ghp:groups- 开头，与原有消息（gcn:）分开：
 * 原有的后台监听不认识这些类型，直接忽略（见 shared/messages 的 isBackgroundMessage）
 */
import type { PageKind, RepoError, RepoList } from './repos'

export type GroupsRequest =
  /** 读取存储库列表；force 时不用缓存 */
  | { readonly type: 'ghp:groups-repos'; readonly owner: string; readonly kind: PageKind; readonly force?: boolean }
  /** 打开设置页的分组标签 */
  | { readonly type: 'ghp:groups-options' }

export type GroupsResponse<T> = { readonly ok: true; readonly data: T } | { readonly ok: false; readonly error: RepoError }

export type ReposResponse = GroupsResponse<RepoList>

const OWNER = /^[A-Za-z0-9_.-]{1,100}$/

export function isGroupsRequest(value: unknown): value is GroupsRequest {
  if (typeof value !== 'object' || value === null) return false
  const v = value as Record<string, unknown>
  if (v.type === 'ghp:groups-options') return true
  return (
    v.type === 'ghp:groups-repos' &&
    typeof v.owner === 'string' &&
    OWNER.test(v.owner) &&
    (v.kind === 'user' || v.kind === 'org') &&
    (v.force === undefined || typeof v.force === 'boolean')
  )
}

export function isReposResponse(value: unknown): value is ReposResponse {
  if (typeof value !== 'object' || value === null) return false
  const v = value as Record<string, unknown>
  if (v.ok === true) {
    const d = v.data as Record<string, unknown> | undefined
    return typeof d === 'object' && d !== null && Array.isArray(d.repos) && typeof d.fetchedAt === 'number'
  }
  return v.ok === false && typeof v.error === 'object' && v.error !== null
}
