import { enableAutoUnmount, mount } from '@vue/test-utils'
import { fakeBrowser } from 'wxt/testing/fake-browser'
import {
  ACCESS_TOKEN_URL,
  canRefresh,
  createAppTokenReader,
  DEVICE_CODE_URL,
  groupsAppAuthItem,
  needsRefresh,
  parseDeviceCode,
  parsePoll,
  readAppAuthRecord,
  toAppAuthRecord,
  type AppAuthRecord,
  type AuthFetch
} from '../../../src/core/groups/app-auth'
import { groupsTokenItem, readGroupsToken } from '../../../src/core/groups/config'
import { seedChineseUi, settle } from '../ui/helpers'
import { importSfc } from '../ui/sfc'

const GroupsAppLogin = await importSfc(() => import('../../../src/components/groups/GroupsAppLogin.vue'))

enableAutoUnmount(afterEach)

const json = (body: unknown, status = 200): Response => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

function record(patch: Partial<AppAuthRecord> = {}): AppAuthRecord {
  return { accessToken: 'ghu_old', refreshToken: 'ghr_old', expiresAt: 10_000_000, refreshExpiresAt: 99_000_000, login: 'octo', ...patch }
}

describe('解析设备码与轮询应答', () => {
  it('设备码：缺省间隔 5 秒、有效期 900 秒', () => {
    expect(parseDeviceCode({ device_code: 'd', user_code: 'ABCD-1234', verification_uri: 'https://github.com/login/device' })).toEqual({
      deviceCode: 'd',
      userCode: 'ABCD-1234',
      verificationUri: 'https://github.com/login/device',
      expiresIn: 900,
      interval: 5
    })
  })

  it('设备码：错误应答给出中文说明', () => {
    expect(() => parseDeviceCode({ error: 'device_flow_disabled' })).toThrow('没有开启设备码登录')
  })

  it('轮询：pending 保持间隔，slow_down 加 5 秒，令牌带刷新信息', () => {
    expect(parsePoll({ error: 'authorization_pending' }, 5)).toEqual({ kind: 'pending', interval: 5 })
    expect(parsePoll({ error: 'slow_down' }, 5)).toEqual({ kind: 'pending', interval: 10 })
    expect(parsePoll({ error: 'access_denied' }, 5)).toMatchObject({ kind: 'error', code: 'access_denied' })
    const result = parsePoll({ access_token: 'ghu_x', refresh_token: 'ghr_x', expires_in: 28800, refresh_token_expires_in: 15897600 }, 5)
    expect(result).toEqual({ kind: 'token', grant: { accessToken: 'ghu_x', refreshToken: 'ghr_x', expiresIn: 28800, refreshExpiresIn: 15897600 } })
    if (result.kind !== 'token') throw new Error('unreachable')
    expect(toAppAuthRecord(result.grant, 1000, 'octo')).toEqual({
      accessToken: 'ghu_x',
      refreshToken: 'ghr_x',
      expiresAt: 1000 + 28800_000,
      refreshExpiresAt: 1000 + 15897600_000,
      login: 'octo'
    })
  })

  it('存储值校验与刷新判断', () => {
    expect(readAppAuthRecord(null)).toBeNull()
    expect(readAppAuthRecord({ accessToken: '' })).toBeNull()
    expect(readAppAuthRecord({ accessToken: 'ghu_a' })).toEqual({
      accessToken: 'ghu_a',
      refreshToken: null,
      expiresAt: null,
      refreshExpiresAt: null,
      login: null
    })
    expect(needsRefresh(record(), 10_000_000 - 61_000)).toBe(false)
    expect(needsRefresh(record(), 10_000_000 - 59_000)).toBe(true)
    expect(canRefresh(record(), 99_000_001)).toBe(false)
    expect(canRefresh(record({ refreshToken: null }), 0)).toBe(false)
  })
})

describe('后台取登录令牌', () => {
  function reader(initial: AppAuthRecord | null, fetchImpl: AuthFetch, now = 0) {
    let stored = initial
    const read = createAppTokenReader({
      fetch: fetchImpl,
      now: () => now,
      get: async () => stored,
      set: async value => {
        stored = value
      }
    })
    return { read, stored: () => stored }
  }

  it('没过期直接用，不发请求', async () => {
    const fetchImpl = vi.fn<AuthFetch>()
    const { read } = reader(record(), fetchImpl, 0)
    expect(await read()).toBe('ghu_old')
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('快过期时刷新一次并保存轮换后的刷新令牌；并发只刷新一次', async () => {
    const fetchImpl = vi.fn<AuthFetch>(async () => json({ access_token: 'ghu_new', refresh_token: 'ghr_new', expires_in: 28800 }))
    const { read, stored } = reader(record(), fetchImpl, 9_990_000)
    expect(await Promise.all([read(), read()])).toEqual(['ghu_new', 'ghu_new'])
    expect(fetchImpl).toHaveBeenCalledTimes(1)
    const [url, init] = fetchImpl.mock.calls[0] ?? []
    expect(url).toBe(ACCESS_TOKEN_URL)
    expect(String(init?.body)).toContain('grant_type=refresh_token')
    expect(String(init?.body)).not.toContain('client_secret')
    expect(stored()).toMatchObject({ accessToken: 'ghu_new', refreshToken: 'ghr_new', login: 'octo' })
  })

  it('刷新令牌失效：清除登录，回到精细令牌', async () => {
    const { read, stored } = reader(record(), async () => json({ error: 'bad_refresh_token' }), 9_990_000)
    expect(await read()).toBe('')
    expect(stored()).toBeNull()
  })

  it('网络临时出错：保留登录，先用旧令牌', async () => {
    const { read, stored } = reader(
      record(),
      async () => {
        throw new TypeError('offline')
      },
      9_990_000
    )
    expect(await read()).toBe('ghu_old')
    expect(stored()).not.toBeNull()
  })

  it('readGroupsToken：登录优先，退出后用精细令牌', async () => {
    const pat = `github_pat_${'p'.repeat(82)}`
    await groupsTokenItem.setValue(pat)
    await groupsAppAuthItem.setValue({ ...record(), expiresAt: Date.now() + 3_600_000 })
    expect(await readGroupsToken()).toBe('ghu_old')
    await groupsAppAuthItem.setValue(null)
    expect(await readGroupsToken()).toBe(pat)
  })
})

describe('设置页「用 GitHub 登录」', () => {
  beforeEach(async () => {
    fakeBrowser.reset()
    await seedChineseUi()
  })

  it('申请验证码 → 显示 → 授权后保存登录与帐户名', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    try {
      let polls = 0
      const fetchImpl = vi.fn<AuthFetch>(async url => {
        if (url === DEVICE_CODE_URL)
          return json({ device_code: 'dev', user_code: 'WXYZ-9876', verification_uri: 'https://github.com/login/device', interval: 5 })
        if (url === ACCESS_TOKEN_URL) {
          polls++
          return polls === 1 ? json({ error: 'authorization_pending' }) : json({ access_token: 'ghu_ok', refresh_token: 'ghr_ok', expires_in: 28800 })
        }
        return json({ login: 'GOXF' })
      })
      const opened: string[] = []
      const wrapper = mount(GroupsAppLogin, { props: { fetch: fetchImpl, openTab: (url: string) => opened.push(url) } })
      await settle()
      await wrapper.get('[data-test="groups-app-signin"]').trigger('click')
      await settle()
      expect(wrapper.get('[data-test="groups-app-code"]').text()).toBe('WXYZ-9876')
      await wrapper.get('[data-test="groups-app-open"]').trigger('click')
      expect(opened).toEqual(['https://github.com/login/device'])
      await vi.advanceTimersByTimeAsync(5000)
      await settle()
      expect(wrapper.find('[data-test="groups-app-status"]').exists()).toBe(false)
      await vi.advanceTimersByTimeAsync(5000)
      await settle()
      expect(await groupsAppAuthItem.getValue()).toMatchObject({ accessToken: 'ghu_ok', refreshToken: 'ghr_ok', login: 'GOXF' })
      expect(wrapper.get('[data-test="groups-app-status"]').text()).toContain('GOXF')
      expect(wrapper.emitted('signed-in')).toHaveLength(1)

      await wrapper.get('[data-test="groups-app-signout"]').trigger('click')
      await settle()
      expect(await groupsAppAuthItem.getValue()).toBeNull()
      expect(wrapper.find('[data-test="groups-app-signin"]').exists()).toBe(true)
    } finally {
      vi.useRealTimers()
    }
  })

  it('用户在 GitHub 上取消：显示原因，不保存', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    try {
      const fetchImpl: AuthFetch = async url =>
        url === DEVICE_CODE_URL
          ? json({ device_code: 'dev', user_code: 'AAAA-BBBB', verification_uri: 'https://github.com/login/device', interval: 5 })
          : json({ error: 'access_denied' })
      const wrapper = mount(GroupsAppLogin, { props: { fetch: fetchImpl } })
      await settle()
      await wrapper.get('[data-test="groups-app-signin"]').trigger('click')
      await settle()
      await vi.advanceTimersByTimeAsync(5000)
      await settle()
      expect(wrapper.get('[data-test="groups-app-error"]').text()).toContain('取消了授权')
      expect(await groupsAppAuthItem.getValue()).toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })
})
