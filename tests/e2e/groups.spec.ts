import type { Page, Route } from '@playwright/test'
import { expect, readFixture, offlineTest as test } from './fixtures'

/**
 * 存储库分组（core/groups）：个人主页「存储库」标签页的离线夹具。
 * github.com 的页面由夹具应答；后台读取存储库列表的 api.github.com 请求由下面的模拟应答（未设置令牌：匿名的 /users/{u}/repos）
 */
const PROFILE_URL = 'https://github.com/octo-user?tab=repositories'

// 扩展后台（Service Worker）发出的 api.github.com 请求也经 context.route 应答
process.env.PW_EXPERIMENTAL_SERVICE_WORKER_NETWORK_EVENTS = '1'

function apiRepo(id: number, name: string, description: string | null): Record<string, unknown> {
  return {
    id,
    name,
    full_name: `octo-user/${name}`,
    owner: { login: 'octo-user' },
    private: false,
    description,
    language: 'TypeScript',
    html_url: `https://github.com/octo-user/${name}`,
    updated_at: '2026-01-01T00:00:00Z',
    pushed_at: '2026-01-02T00:00:00Z',
    stargazers_count: 2,
    forks_count: 0
  }
}

const REPOS = [apiRepo(101, 'web-app', 'Pull requests'), apiRepo(102, 'api-server', null), apiRepo(103, 'dotfiles', null)]

async function serveProfile(page: Page, pages: string[] = []): Promise<string[]> {
  const apiCalls: string[] = []
  const context = page.context()
  await context.route('https://github.com/octo-user*', async (route: Route) => {
    pages.push(route.request().url())
    await route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: await readFixture('groups-profile.html') })
  })
  await context.route('https://api.github.com/**', async (route: Route) => {
    apiCalls.push(route.request().url())
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(REPOS) })
  })
  return apiCalls
}

const root = (page: Page) => page.locator('#ghp-groups-root')

test.describe('存储库分组', () => {
  test('分组视图取代列表；新建分组、拖放、撤销、切换原始；刷新后保留；界面不被汉化引擎改动', async ({ page, extension }) => {
    const apiCalls = await serveProfile(page)
    await page.goto(PROFILE_URL)
    await expect(root(page)).toBeVisible()
    await expect(root(page)).toHaveAttribute('translate', 'no')
    await expect(root(page).locator('.gtf-repo-name')).toHaveText(['api-server', 'dotfiles', 'web-app'])
    expect(apiCalls.some(url => url.includes('/users/octo-user/repos'))).toBe(true)
    await expect(page.locator('#user-repositories-list')).toBeHidden()
    // 汉化引擎在工作（页面上的 Sort 按钮被翻译）；分组视图带不翻译标记，插入其中的同样英文保持原样
    await expect(page.locator('[data-fx="filters"] button').last()).toHaveText('排序')
    await root(page).evaluate(el => {
      const probe = document.createElement('button')
      probe.dataset.probe = ''
      probe.textContent = 'Sort'
      el.querySelector('.gtf-toolbar')?.append(probe)
    })
    await page.waitForTimeout(500)
    await expect(root(page).locator('[data-probe]')).toHaveText('Sort')
    await expect(root(page).locator('.gtf-repo-desc')).toHaveText('Pull requests')
    await expect(root(page).locator('.gtf-toolbar-status')).toContainText('未设置令牌')

    // 新建分组
    await root(page).getByRole('button', { name: '新建分组' }).click()
    const dialog = page.locator('dialog.gtf-dialog')
    await dialog.getByRole('textbox', { name: '分组名称' }).fill('前端')
    await dialog.getByRole('button', { name: '创建分组' }).click()
    await expect(root(page).locator('.gtf-group-name')).toHaveText(['前端', '未分组'])

    // 拖动 web-app 的手柄到「前端」
    const group = root(page).locator('section[data-key]:not(.gtf-ungrouped)').first()
    await root(page).locator('li[data-repo="web-app"] .gtf-grip').dragTo(group.locator('.gtf-group-head'))
    await expect(group.locator('.gtf-repo-name')).toHaveText(['web-app'])

    // 已写入同步存储
    await expect
      .poll(async () =>
        extension.page.evaluate(async () => {
          const { chrome } = globalThis as unknown as { chrome: { storage: { sync: { get(k: null): Promise<Record<string, unknown>> } } } }
          const items = await chrome.storage.sync.get(null)
          return Object.keys(items)
            .filter(key => key.startsWith('ghp.grp.'))
            .sort()
        })
      )
      .toEqual(['ghp.grp.assign.octo-user.0', 'ghp.grp.meta.octo-user'])

    // 撤销、重做
    await root(page).getByRole('button', { name: '撤销' }).click()
    await expect(group.locator('.gtf-repo-name')).toHaveCount(0)
    await root(page).getByRole('button', { name: '重做' }).click()
    await expect(group.locator('.gtf-repo-name')).toHaveText(['web-app'])

    // 切到原始：GitHub 的列表回来
    await root(page).getByRole('button', { name: '原始', exact: true }).click()
    await expect(page.locator('#user-repositories-list')).toBeVisible()
    await expect(root(page).locator('.gtf-body')).toBeHidden()
    await root(page).getByRole('button', { name: '分组', exact: true }).click()
    await expect(page.locator('#user-repositories-list')).toBeHidden()

    // 刷新后分组仍在
    await page.reload()
    await expect(root(page).locator('section[data-key]:not(.gtf-ungrouped) .gtf-repo-name')).toHaveText(['web-app'])
  })

  test('关闭分组功能：页面保持原样', async ({ page, extension }) => {
    await extension.page.evaluate(async () => {
      const { chrome } = globalThis as unknown as { chrome: { storage: { sync: { set(v: unknown): Promise<void> } } } }
      await chrome.storage.sync.set({ groupsConfig: { enabled: false, orgs: true, others: false } })
    })
    await serveProfile(page)
    await page.goto(PROFILE_URL)
    await expect(page.locator('#user-repositories-list')).toBeVisible()
    await page.waitForTimeout(1000)
    await expect(root(page)).toHaveCount(0)
  })

  test('分组视图取代列表时暂停该页的自动加载；切回原始后恢复', async ({ page, extension }) => {
    await extension.setSettings({ autoLoad: true })
    const pages: string[] = []
    await serveProfile(page, pages)
    await page.goto(PROFILE_URL)
    await expect(root(page).locator('.gtf-repo-name')).toHaveCount(3)
    await page.waitForTimeout(1500)
    expect(pages.filter(url => url.includes('page=2'))).toEqual([])
    await root(page).getByRole('button', { name: '原始', exact: true }).click()
    await expect.poll(() => pages.filter(url => url.includes('page=2')).length).toBeGreaterThan(0)
  })

  test('组织的存储库页（React 列表外框）：挂载分组视图，读取 /orgs/{org}/repos', async ({ page }) => {
    const apiCalls: string[] = []
    await page.context().route('https://github.com/orgs/octo-org/repositories*', route =>
      route.fulfill({
        status: 200,
        contentType: 'text/html; charset=utf-8',
        body: '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="user-login" content="octo-user"><title>Repositories</title></head><body><main><div data-listview-repos-list><h2 class="sr-only">Repositories list</h2><ul><li>web-app</li></ul></div></main></body></html>'
      })
    )
    await page.context().route('https://api.github.com/**', route => {
      apiCalls.push(route.request().url())
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(REPOS) })
    })
    await page.goto('https://github.com/orgs/octo-org/repositories')
    await expect(root(page).locator('.gtf-repo-name')).toHaveCount(3)
    await expect(page.locator('[data-listview-repos-list]')).toBeHidden()
    expect(apiCalls.some(url => url.includes('/orgs/octo-org/repos'))).toBe(true)
  })

  test('配置仓库后端：改动约 2 秒后经后台写入 groups.json；在 GitHub 上手改后刷新页面采用远端', async ({ page, extension }) => {
    const TOKEN = `github_pat_${'e'.repeat(82)}`
    await extension.page.evaluate(async token => {
      const { chrome } = globalThis as unknown as {
        chrome: { storage: { sync: { set(v: unknown): Promise<void> }; local: { set(v: unknown): Promise<void> } } }
      }
      await chrome.storage.local.set({ groupsToken: token })
      await chrome.storage.sync.set({
        groupsStorage: { backend: 'config-repo', repo: 'octo-user/github-groups-config', path: 'groups.json', branch: 'main' }
      })
    }, TOKEN)
    await page
      .context()
      .route('https://github.com/octo-user*', async route =>
        route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: await readFixture('groups-profile.html') })
      )
    // 内存里的 Contents API：文件、sha、写入记录
    let file: { text: string; sha: string } | null = null
    let shaCount = 0
    const puts: { message: string; sha?: string; text: string }[] = []
    const auth: (string | null)[] = []
    await page.context().route('https://api.github.com/**', async route => {
      const request = route.request()
      const url = new URL(request.url())
      auth.push(request.headers()['authorization'] ?? null)
      const json = (status: number, body: unknown) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) })
      if (url.pathname === '/user') return json(200, { login: 'octo-user' })
      if (url.pathname === '/user/repos' || url.pathname.endsWith('/repos')) return json(200, REPOS)
      if (url.pathname === '/repos/octo-user/github-groups-config')
        return json(200, { private: false, default_branch: 'main', size: file ? 1 : 0, permissions: { push: true } })
      if (url.pathname === '/repos/octo-user/github-groups-config/contents/groups.json') {
        if (request.method() === 'GET') {
          if (!file) return json(404, { message: 'This repository is empty.' })
          return json(200, { type: 'file', encoding: 'base64', sha: file.sha, content: Buffer.from(file.text, 'utf8').toString('base64') })
        }
        if (request.method() === 'PUT') {
          const body = request.postDataJSON() as { message: string; content: string; sha?: string }
          if ((file?.sha ?? undefined) !== body.sha) return json(409, { message: 'does not match' })
          const text = Buffer.from(body.content, 'base64').toString('utf8')
          file = { text, sha: `sha${++shaCount}` }
          puts.push({ message: body.message, ...(body.sha ? { sha: body.sha } : {}), text })
          return json(file && body.sha ? 200 : 201, { content: { sha: file.sha } })
        }
      }
      return json(404, { message: 'Not Found' })
    })

    await page.goto(PROFILE_URL)
    await expect(root(page).locator('.gtf-repo-name')).toHaveCount(3)
    await root(page).getByRole('button', { name: '新建分组' }).click()
    const dialog = page.locator('dialog.gtf-dialog')
    await dialog.getByRole('textbox', { name: '分组名称' }).fill('前端')
    await dialog.getByRole('button', { name: '创建分组' }).click()
    const group = root(page).locator('section[data-key]:not(.gtf-ungrouped)').first()
    await root(page).locator('li[data-repo="web-app"] .gtf-grip').dragTo(group.locator('.gtf-group-head'))
    await expect(group.locator('.gtf-repo-name')).toHaveText(['web-app'])

    // 两次改动在防抖内合并成一次提交（新建文件）
    await expect.poll(() => puts.length, { timeout: 10_000 }).toBe(1)
    await page.waitForTimeout(2500)
    expect(puts).toHaveLength(1)
    expect(puts[0]?.message).toBe('groups: 新建分组配置')
    const written = JSON.parse(puts[0]!.text) as {
      format: string
      version: number
      owners: Record<string, { groups: { id: string; name: string }[]; assign: Record<string, string> }>
    }
    expect(written.format).toBe('github-repository-groups')
    expect(written.version).toBe(2)
    const id = written.owners['octo-user']!.groups[0]!.id
    expect(written.owners['octo-user']).toEqual({ groups: [{ id, name: '前端' }], assign: { '101': id } })
    expect(puts[0]!.text).toContain('\n  "owners": {')
    expect(auth.every(value => value === `Bearer ${TOKEN}`)).toBe(true)

    // 在 GitHub 上手改：改名、把 api-server 也归进去
    const edited = { ...written, owners: { 'octo-user': { groups: [{ id, name: '手改的分组' }], assign: { '101': id, '102': id } } } }
    file = { text: `${JSON.stringify(edited, null, 2)}\n`, sha: `sha${++shaCount}` }
    await page.reload()
    await expect(root(page).locator('.gtf-group-name').first()).toHaveText('手改的分组', { timeout: 10_000 })
    await expect(root(page).locator('section[data-key]:not(.gtf-ungrouped) .gtf-repo-name')).toHaveText(['api-server', 'web-app'])
    // 采用远端后与远端相同，不写回
    await page.waitForTimeout(2500)
    expect(puts).toHaveLength(1)

    // 手改出错（JSON 无效）：不覆盖，设置页显示中文错误
    file = { text: '{ "format": ', sha: `sha${++shaCount}` }
    await extension.page.goto(extension.page.url().replace(/[^/]*$/, 'options.html#groups'))
    const status = extension.page.locator('[data-test="groups-sync-status"]')
    await expect(status).toBeVisible()
    await status.locator('[data-test="groups-sync-now"]').click()
    await expect(status.locator('[data-test="groups-sync-error"]')).toContainText('不是有效的 JSON')
    expect(file?.text).toBe('{ "format": ')
    expect(puts).toHaveLength(1)
  })

  test('新版仓库页 /repos（React 列表、混合多个所有者）：挂载分组视图；他人存储库按全名、自己的按 ID 存在登录帐户名下；搜索、侧栏重绘后跟随', async ({
    page,
    extension
  }) => {
    const apiCalls: string[] = []
    await page
      .context()
      .route('https://github.com/repos*', async route =>
        route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: await readFixture('groups-repos.html') })
      )
    // 匿名的 /users/GOXF/repos：只有公开的自己的存储库（用来取数字 ID）
    const own = [
      {
        ...apiRepo(202, 'sub2api-hark', 'sub2api 分支与 Hark 平台'),
        full_name: 'GOXF/sub2api-hark',
        owner: { login: 'GOXF' },
        html_url: 'https://github.com/GOXF/sub2api-hark'
      },
      {
        ...apiRepo(207, 'DeskBox', null),
        full_name: 'GOXF/DeskBox',
        owner: { login: 'GOXF' },
        html_url: 'https://github.com/GOXF/DeskBox',
        fork: true
      }
    ]
    await page.context().route('https://api.github.com/**', route => {
      apiCalls.push(route.request().url())
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(own) })
    })
    // 12 行放得下：拖动时不需要滚动（滚动后 HTML5 拖放会从别的行开始）
    await page.setViewportSize({ width: 1280, height: 1400 })
    await page.goto('https://github.com/repos?q=contributor%3A%40me')
    await expect(root(page)).toBeVisible()
    await expect(root(page).locator('.gtf-repo-name')).toHaveCount(12)
    await expect(root(page).locator('li[data-repo="qybaihe/botark"]')).toBeVisible()
    // 分组内按页面上的顺序（GitHub 的相关性排序）
    await expect(root(page).locator('.gtf-repo-name').first()).toHaveText('GOXF/douyin-console')
    await expect(page.locator('[data-fx="results"]')).toBeHidden()
    await expect(page.locator('[data-fx="search"] input')).toBeVisible()
    await expect(page.locator('[data-fx="sidebar"]')).toBeVisible()
    expect(apiCalls.some(url => url.includes('/users/GOXF/repos'))).toBe(true)
    // 分组视图在结果区之前（列表外框之外）
    expect(await root(page).evaluate(el => (el.nextElementSibling as HTMLElement | null)?.dataset.fx)).toBe('results')

    await root(page).getByRole('button', { name: '新建分组' }).click()
    const dialog = page.locator('dialog.gtf-dialog')
    await dialog.getByRole('textbox', { name: '分组名称' }).fill('工具')
    await dialog.getByRole('button', { name: '创建分组' }).click()
    const group = root(page).locator('section[data-key]:not(.gtf-ungrouped)').first()
    await root(page).locator('li[data-repo="qybaihe/botark"] .gtf-grip').dragTo(group.locator('.gtf-group-head'))
    await expect(group.locator('.gtf-repo-name')).toHaveText(['qybaihe/botark'])
    await root(page).locator('li[data-repo="GOXF/DeskBox"] .gtf-grip').dragTo(group.locator('.gtf-group-head'))
    await expect(group.locator('.gtf-repo-name')).toHaveText(['GOXF/DeskBox', 'qybaihe/botark'])

    // 存在登录帐户名下：他人的按全名，自己的按数字 ID
    const readAssign = () =>
      extension.page.evaluate(async () => {
        const { chrome } = globalThis as unknown as { chrome: { storage: { sync: { get(k: null): Promise<Record<string, unknown>> } } } }
        const items = await chrome.storage.sync.get(null)
        return items['ghp.grp.assign.goxf.0'] as Record<string, string> | undefined
      })
    await expect.poll(async () => Object.keys((await readAssign()) ?? {}).sort()).toEqual(['207', 'qybaihe/botark'])

    // 撤销、重做
    await root(page).getByRole('button', { name: '撤销' }).click()
    await expect(group.locator('.gtf-repo-name')).toHaveText(['qybaihe/botark'])
    await root(page).getByRole('button', { name: '重做' }).click()
    await expect(group.locator('.gtf-repo-name')).toHaveText(['GOXF/DeskBox', 'qybaihe/botark'])

    // 搜索：React 先清空（加载中）再整块重绘；分组视图跟着只剩匹配的
    const search = page.locator('[data-fx="search"] input')
    await search.fill('botark')
    await search.press('Enter')
    await expect(root(page).locator('.gtf-repo-name')).toHaveText(['qybaihe/botark', 'GOXF/botark'])
    await expect(page.locator('[data-fx="results"]')).toBeHidden()
    // 没有结果：GitHub 的提示露出来，分组视图摘下
    await search.fill('no-such-repo')
    await search.press('Enter')
    // （提示文字会被汉化引擎翻译：按位置找）
    await expect(page.locator('[data-fx="results"] h3')).toBeVisible()
    await expect(root(page)).toHaveCount(0)
    // 侧栏「My forks」：列表回来，分组视图重新挂上
    await page.locator('[data-fx="nav-forks"]').click()
    await expect(root(page).locator('.gtf-repo-name')).toHaveText(['GOXF/DeskBox', 'GOXF/botark'])
    await expect(page.locator('[data-fx="results"]')).toBeHidden()

    // 原始 / 分组
    await root(page).getByRole('button', { name: '原始', exact: true }).click()
    await expect(page.locator('[data-fx="results"]')).toBeVisible()
    await root(page).getByRole('button', { name: '分组', exact: true }).click()
    await expect(page.locator('[data-fx="results"]')).toBeHidden()

    // 刷新后仍在
    await page.goto('https://github.com/repos?q=contributor%3A%40me')
    await expect(root(page).locator('section[data-key]:not(.gtf-ungrouped) .gtf-repo-name')).toHaveText(['GOXF/DeskBox', 'qybaihe/botark'])
  })
})
