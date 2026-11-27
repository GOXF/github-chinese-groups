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
})
