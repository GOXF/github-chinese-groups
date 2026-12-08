import { afterEach, describe, expect, it } from 'vitest'
import { createMatcher, normalizeText } from '../../../src/core/matcher'
import { detectPages } from '../../../src/core/page'
import { createTranslator, type Translator } from '../../../src/core/translator'
import type { LocaleBundle } from '../../../src/core/types'
import { zhCN } from '../../../src/locales/zh-CN/index'
import dependencyGraph from '../../../src/locales/zh-CN/insights/dependency-graph'
import { zhTW } from '../../../src/locales/zh-TW/index'
import twDependencyGraph from '../../../src/locales/zh-TW/insights/dependency-graph'
import { settle } from '../core/helpers'

const URL = 'https://github.com/setube/ogame-vue-ts/network/dependencies'
const PAGES = ['common', 'repository', 'insights'] as const
const HASH = 'ec4d22e'
const HREF = '/setube/ogame-vue-ts/commit/ec4d22e2c4c4a7f8ca8130b6cb761d561688de5c'
const ICON = '<svg aria-hidden="true" class="octicon octicon-dot-fill"><path d="M8 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z"></path></svg>'
const LINK = `<a class="Link--inTextBlock" href="${HREF}">${HASH}</a>`
const PROGRESS = `Dependency file check in progress for commit ${LINK}…`

const CASES = [
  {
    name: '简体',
    bundle: zhCN,
    dictionary: dependencyGraph,
    prefix: '正在检查以下提交的依赖文件',
    progress: `正在检查提交 ${HASH} 的依赖文件…`,
    completed: '依赖文件检查于',
    commit: '对应提交'
  },
  {
    name: '繁体',
    bundle: zhTW,
    dictionary: twDependencyGraph,
    prefix: '正在檢查以下提交的相依性檔案',
    progress: `正在檢查提交 ${HASH} 的相依性檔案…`,
    completed: '相依性檔案檢查於',
    commit: '對應提交'
  }
] as const

let translator: Translator | undefined

afterEach(() => {
  translator?.stop()
  translator = undefined
  document.body.innerHTML = ''
})

function start(bundle: LocaleBundle): void {
  const pages = detectPages(new globalThis.URL(URL))
  expect(pages).toEqual(PAGES)
  translator = createTranslator({ matcher: createMatcher(bundle), host: window, resolvePages: () => pages })
  translator.start()
}

describe.each(CASES)('依赖文件检查状态（$name）', ({ bundle, dictionary, prefix, progress, completed, commit }) => {
  it('补齐分段文字，短片段仅在洞察页面生效', () => {
    const matcher = createMatcher([['insights', dictionary]])
    expect(matcher.translateRaw('Dependency file check in progress for commit ', PAGES)).toBe(`${prefix} `)
    expect(matcher.translateRaw(' for commit ', PAGES)).toBe(` ${commit} `)
    expect(matcher.translate('for commit', ['common', 'repository', 'issues'])).toBeUndefined()
  })

  it.each([false, true])('翻译进行中状态并保留提交链接（图标：%s）', icon => {
    document.body.innerHTML = `<main><div class="Subhead-description">${icon ? ICON : ''}${PROGRESS}</div></main>`
    const status = document.querySelector('.Subhead-description')!
    const link = status.querySelector('a')!
    const original = status.textContent
    start(bundle)

    expect(normalizeText(status.textContent ?? '')).toBe(progress)
    expect(status.querySelector('a')).toBe(link)
    expect(link.textContent).toBe(HASH)
    expect(link.getAttribute('href')).toBe(HREF)
    expect(status.querySelectorAll('svg')).toHaveLength(icon ? 1 : 0)

    translator!.stop()
    expect(status.textContent).toBe(original)
    expect(status.querySelector('a')).toBe(link)
    expect(link.getAttribute('href')).toBe(HREF)
  })

  it('异步插入 include-fragment 后翻译状态', async () => {
    document.body.innerHTML = '<main><div class="Subhead-description"><include-fragment></include-fragment></div></main>'
    start(bundle)
    const fragment = document.querySelector('include-fragment')!
    fragment.innerHTML = `${ICON}${PROGRESS}`
    const link = fragment.querySelector('a')!
    await settle()

    expect(normalizeText(fragment.textContent ?? '')).toBe(progress)
    expect(fragment.querySelector('a')).toBe(link)
    expect(link.getAttribute('href')).toBe(HREF)
  })

  it.each([false, true])('完成状态保留时间与提交元素（图标：%s）', icon => {
    document.body.innerHTML = `<main><div class="Subhead-description">${icon ? ICON : ''}Dependency files checked <relative-time datetime="2026-11-29T00:00:00Z">2 hours ago</relative-time> for commit ${LINK}</div></main>`
    const status = document.querySelector('.Subhead-description')!
    const time = status.querySelector('relative-time')!
    const link = status.querySelector('a')!
    start(bundle)

    expect(status.textContent).toContain(completed)
    expect(status.textContent).toContain(commit)
    expect(status.textContent).not.toContain('for commit')
    expect(status.querySelector('relative-time')).toBe(time)
    expect(time.getAttribute('datetime')).toBe('2026-11-29T00:00:00Z')
    expect(status.querySelector('a')).toBe(link)
    expect(link.textContent).toBe(HASH)
    expect(link.getAttribute('href')).toBe(HREF)
  })

  it('不改写用户 Markdown 正文', () => {
    document.body.innerHTML = `<main><div class="markdown-body">${ICON}${PROGRESS}</div></main>`
    const body = document.querySelector('.markdown-body')!
    const original = body.innerHTML
    start(bundle)
    expect(body.innerHTML).toBe(original)
  })
})
