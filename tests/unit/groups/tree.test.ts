import { describe, expect, it } from 'vitest'
import { applyFilter, EMPTY_FILTER, parseFilterFromUrl, splitQuery, urlWithout } from '../../../src/core/groups/filters'
import type { OwnerGroups } from '../../../src/core/groups/model'
import { findGroup, flattenGroups, groupOf, groupRepos, reposIn } from '../../../src/core/groups/tree'
import { repo } from './fixtures'

const STATE: OwnerGroups = {
  groups: [
    { id: 'aaaaaaaa', name: 'Client' },
    { id: 'bbbbbbbb', name: 'Frontend', parent: 'aaaaaaaa' },
    { id: 'cccccccc', name: 'Empty' }
  ],
  assign: { '1': 'bbbbbbbb', '2': 'aaaaaaaa', '99': 'aaaaaaaa' }
}

const REPOS = [
  repo(1, 'web', { language: 'TypeScript', pushedAt: '2026-03-01T00:00:00Z', stargazers: 5 }),
  repo(2, 'api', { language: 'Go', pushedAt: '2026-02-01T00:00:00Z', private: true }),
  repo(3, 'dotfiles', { fork: true, pushedAt: '2026-04-01T00:00:00Z' })
]

describe('groupRepos', () => {
  it('按归属放入分组，其余为未分组；空分组也列出；子分组嵌套', () => {
    const g = groupRepos(REPOS, STATE)
    expect(g.groups.map(x => x.name)).toEqual(['Client', 'Empty'])
    const client = findGroup(g.groups, 'aaaaaaaa')!
    expect(client.repos.map(r => r.name)).toEqual(['api'])
    expect(client.children[0]?.repos.map(r => r.name)).toEqual(['web'])
    expect(client.children[0]?.depth).toBe(2)
    expect(reposIn(client).map(r => r.name)).toEqual(['api', 'web'])
    expect(g.ungrouped.map(r => r.name)).toEqual(['dotfiles'])
    expect(flattenGroups(g.groups).map(x => x.name)).toEqual(['Client', 'Frontend', 'Empty'])
    expect(groupOf(REPOS[0]!, STATE)).toBe('bbbbbbbb')
    expect(groupOf(REPOS[2]!, STATE)).toBeNull()
  })
})

describe('GitHub 筛选', () => {
  it('从地址读取；组织页的 q 里的限定词拆出', () => {
    expect(parseFilterFromUrl('https://github.com/octo?tab=repositories&q=we&type=fork&language=go&sort=name')).toEqual({
      q: 'we',
      type: 'fork',
      language: 'go',
      sort: 'name'
    })
    expect(splitQuery('web language:go type:private is:bogus')).toEqual({ text: 'web', type: 'private', language: 'go' })
    expect(urlWithout('https://github.com/octo?tab=repositories&language=go', 'language')).toBe('https://github.com/octo?tab=repositories')
  })

  it('筛选时去掉空分组，保留匹配项的上级分组', () => {
    const g = applyFilter(groupRepos(REPOS, STATE), { ...EMPTY_FILTER, language: 'typescript' })
    expect(g.groups.map(x => x.name)).toEqual(['Client'])
    expect(g.groups[0]?.repos).toEqual([])
    expect(g.groups[0]?.children[0]?.repos.map(r => r.name)).toEqual(['web'])
    expect(g.ungrouped).toEqual([])
  })

  it('默认最近更新的分组在前；按名称排序', () => {
    const recent = applyFilter(groupRepos(REPOS, STATE), EMPTY_FILTER)
    expect(recent.groups.map(x => x.name)).toEqual(['Client', 'Empty'])
    const byType = applyFilter(groupRepos(REPOS, STATE), { ...EMPTY_FILTER, type: 'private' })
    expect(reposIn(byType.groups[0]!).map(r => r.name)).toEqual(['api'])
  })
})
