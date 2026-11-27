/**
 * 分组功能的设置、界面偏好与令牌（WXT 存储项）。与原有设置（sync:settings）分开存放，上游合并时互不影响。
 * - 设置 sync:groupsConfig：随浏览器账号同步；
 * - 界面偏好 local:groupsPrefs：分组视图 / 原始列表、折叠状态，只在本机；
 * - 令牌 local:groupsToken：只存在本机（不同步、不进全部备份），只由后台与设置页读取。
 *   没有填写时用「下载次数」处保存的个人访问令牌（local:githubToken）
 */
import { storage } from 'wxt/utils/storage'
import { githubTokenItem } from '../../shared/github-api'
import { normalizeGroupsToken } from './repos'

export interface GroupsConfig {
  /** 分组功能总开关（还受扩展总开关控制） */
  readonly enabled: boolean
  /** 在组织的存储库页（/orgs/<组织>/repositories）启用 */
  readonly orgs: boolean
  /** 在他人主页的存储库标签页也启用（默认只在自己的主页） */
  readonly others: boolean
}

export const DEFAULT_GROUPS_CONFIG: GroupsConfig = { enabled: true, orgs: true, others: false }

export type ViewMode = 'grouped' | 'original'

export interface GroupsPrefs {
  readonly viewMode: ViewMode
  /** 分组 ID（或 UNGROUPED_KEY）→ 是否折叠 */
  readonly collapsed: Readonly<Record<string, boolean>>
}

export const DEFAULT_GROUPS_PREFS: GroupsPrefs = { viewMode: 'grouped', collapsed: {} }
/** 「未分组」区域在折叠状态、拖放目标里的键 */
export const UNGROUPED_KEY = '__ungrouped'

export const groupsConfigItem = storage.defineItem<Partial<GroupsConfig>>('sync:groupsConfig', { fallback: DEFAULT_GROUPS_CONFIG })
export const groupsPrefsItem = storage.defineItem<Partial<GroupsPrefs>>('local:groupsPrefs', { fallback: DEFAULT_GROUPS_PREFS })
export const groupsTokenItem = storage.defineItem<string>('local:groupsToken', { fallback: '' })

export function mergeGroupsConfig(value: unknown): GroupsConfig {
  if (typeof value !== 'object' || value === null) return DEFAULT_GROUPS_CONFIG
  const v = value as Record<string, unknown>
  const pick = (key: keyof GroupsConfig): boolean => (typeof v[key] === 'boolean' ? (v[key] as boolean) : DEFAULT_GROUPS_CONFIG[key])
  return { enabled: pick('enabled'), orgs: pick('orgs'), others: pick('others') }
}

export function mergeGroupsPrefs(value: unknown): GroupsPrefs {
  if (typeof value !== 'object' || value === null) return DEFAULT_GROUPS_PREFS
  const v = value as Record<string, unknown>
  const collapsed: Record<string, boolean> = {}
  if (typeof v.collapsed === 'object' && v.collapsed !== null) {
    for (const [key, on] of Object.entries(v.collapsed as Record<string, unknown>)) if (on === true) collapsed[key] = true
  }
  return { viewMode: v.viewMode === 'original' ? 'original' : 'grouped', collapsed }
}

export async function getGroupsConfig(): Promise<GroupsConfig> {
  return mergeGroupsConfig(await groupsConfigItem.getValue())
}

export async function setGroupsConfig(patch: Partial<GroupsConfig>): Promise<GroupsConfig> {
  const next = { ...(await getGroupsConfig()), ...patch }
  await groupsConfigItem.setValue(next)
  return next
}

export function watchGroupsConfig(callback: (config: GroupsConfig) => void): () => void {
  return groupsConfigItem.watch(value => callback(mergeGroupsConfig(value)))
}

export async function getGroupsPrefs(): Promise<GroupsPrefs> {
  return mergeGroupsPrefs(await groupsPrefsItem.getValue())
}

export async function setGroupsPrefs(patch: Partial<GroupsPrefs>): Promise<GroupsPrefs> {
  const next = mergeGroupsPrefs({ ...(await getGroupsPrefs()), ...patch })
  await groupsPrefsItem.setValue(next)
  return next
}

/** 读取分组用的令牌：分组自己的，没有时用下载次数处的；都没有、写法不符时为空串 */
export async function readGroupsToken(): Promise<string> {
  try {
    const own = normalizeGroupsToken(String(await groupsTokenItem.getValue()))
    if (own) return own
    return normalizeGroupsToken(String(await githubTokenItem.getValue())) ?? ''
  } catch {
    return ''
  }
}
