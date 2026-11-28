// @vitest-environment node
import { createHash, createPublicKey } from 'node:crypto'
import type { ConfigEnv, UserManifest, UserManifestFn } from 'wxt'

// 只取配置对象，不加载 WXT
vi.mock('wxt', () => ({ defineConfig: (config: unknown) => config }))

const ENV = { mode: 'production', command: 'build', browser: 'chrome', manifestVersion: 3 } as ConfigEnv

/** Chrome 由公钥算扩展 ID：DER 的 sha256 前 16 字节，每个十六进制位 0–f 映射成 a–p */
function extensionId(base64Der: string): string {
  const hex = createHash('sha256').update(Buffer.from(base64Der, 'base64')).digest('hex').slice(0, 32)
  return [...hex].map(c => String.fromCharCode(97 + parseInt(c, 16))).join('')
}

describe('固定扩展 ID（清单 key 字段）', () => {
  it('公钥是 RSA 2048 的 SubjectPublicKeyInfo DER，算出的 ID 与 CHROME_EXTENSION_ID 一致', async () => {
    const { CHROME_PUBLIC_KEY, CHROME_EXTENSION_ID } = await import('../../../wxt.config')
    const key = createPublicKey({ key: Buffer.from(CHROME_PUBLIC_KEY, 'base64'), format: 'der', type: 'spki' })
    expect(key.asymmetricKeyType).toBe('rsa')
    expect(key.asymmetricKeyDetails?.modulusLength).toBe(2048)
    expect(extensionId(CHROME_PUBLIC_KEY)).toBe(CHROME_EXTENSION_ID)
    expect(CHROME_EXTENSION_ID).toBe('coppcnllbiamgllobllobkhohjfgmndm')
  })

  it.each([
    ['chrome', true],
    ['edge', false],
    ['firefox', false],
    ['safari', false]
  ])('%s 构建：写入 key = %s', async (browser, expected) => {
    const { default: config, CHROME_PUBLIC_KEY } = await import('../../../wxt.config')
    const manifest = (await (config.manifest as UserManifestFn)({ ...ENV, browser })) as UserManifest & { key?: string }
    expect(manifest.key).toBe(expected ? CHROME_PUBLIC_KEY : undefined)
  })
})
