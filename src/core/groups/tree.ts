/**
 * 分组树：把存储库列表按分组排好（纯函数）。移植自 hash7ff/github-repository-groups（MIT）的 src/core/grouping.ts
 */
import { childrenOf, MAX_DEPTH, type OwnerGroups } from './model'

/** 渲染用的存储库摘要（只取需要的字段） */
export interface RepoSummary {
  /** GitHub 的数字存储库 ID：改名、转移不变，分组按它归属 */
  id: number
  name: string
  fullName: string
  owner: string
  private: boolean
  description: string | null
  language: string | null
  pushedAt: string | null
  updatedAt: string
  htmlUrl: string
  archived: boolean
  fork: boolean
  mirror: boolean
  template: boolean
  stargazers: number
  forks: number
}

/** 显示用的分组：自己的存储库与子分组。depth 顶层为 1 */
export interface RepoGroup {
  id: string
  name: string
  depth: number
  repos: RepoSummary[]
  children: RepoGroup[]
}

export interface Grouped {
  groups: RepoGroup[]
  ungrouped: RepoSummary[]
}

const collator = new Intl.Collator(undefined, { sensitivity: 'base', numeric: true })
export const byName = (a: { name: string }, b: { name: string }): number => collator.compare(a.name, b.name)

/** 每个存储库放进它归属的分组，没有归属的放进未分组。所有定义的分组都列出，空的也列出 */
export function groupRepos(repos: readonly RepoSummary[], state: OwnerGroups): Grouped {
  const lists = new Map<string, RepoSummary[]>(state.groups.map(g => [g.id, []]))
  const ungrouped: RepoSummary[] = []
  for (const repo of repos) {
    const groupId = state.assign[String(repo.id)]
    const list = groupId === undefined ? undefined : lists.get(groupId)
    if (list) list.push(repo)
    else ungrouped.push(repo)
  }
  const build = (parent: string | null, depth: number): RepoGroup[] =>
    depth > MAX_DEPTH
      ? []
      : childrenOf(state.groups, parent)
          .map(g => ({ id: g.id, name: g.name, depth, repos: (lists.get(g.id) ?? []).sort(byName), children: build(g.id, depth + 1) }))
          .sort(byName)
  ungrouped.sort(byName)
  return { groups: build(null, 1), ungrouped }
}

/** 分组及其各级子分组中的全部存储库 */
export function reposIn(group: RepoGroup): RepoSummary[] {
  return [...group.repos, ...group.children.flatMap(reposIn)]
}

/** 按显示顺序展开：每个分组后紧跟其子分组（列出全部分组的菜单用） */
export function flattenGroups(groups: readonly RepoGroup[]): RepoGroup[] {
  return groups.flatMap(g => [g, ...flattenGroups(g.children)])
}

/** 在各层中查找分组 */
export function findGroup(groups: readonly RepoGroup[], id: string): RepoGroup | null {
  for (const g of groups) {
    if (g.id === id) return g
    const inner = findGroup(g.children, id)
    if (inner) return inner
  }
  return null
}

/** 存储库所在的分组；不在分组中时为 null */
export function groupOf(repo: Pick<RepoSummary, 'id'>, state: OwnerGroups): string | null {
  const id = state.assign[String(repo.id)]
  return id !== undefined && state.groups.some(g => g.id === id) ? id : null
}
