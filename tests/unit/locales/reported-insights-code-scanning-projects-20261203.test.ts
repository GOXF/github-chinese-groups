import { afterEach, describe, expect, it } from 'vitest'
import { createMatcher } from '../../../src/core/matcher'
import { detectPages } from '../../../src/core/page'
import { createTranslator, type Translator } from '../../../src/core/translator'
import { zhCN } from '../../../src/locales/zh-CN'
import { zhTW } from '../../../src/locales/zh-TW'

const COMMUNITY_URL = new URL('https://github.com/setube/stackprism/graphs/community?period=last_year')
const CODE_SCANNING_URL = new URL(
  'https://github.com/setube/stackprism/security/code-scanning/tools/CodeQL/status/configurations/automatic/a6cb24c8ba37f0a28a0b6292647c90c7a52801e94029a1e730951829e240f7d1'
)

describe.each([
  {
    name: '简体中文',
    bundle: zhCN,
    visits: ['0 次匿名访问', '4 次已登录访问'],
    chartLabels: ['数量', '时间线'],
    loggedIn: '已登录',
    warning: '1 条警告',
    heading: '语法错误导致部分文件无法处理',
    parseError: (path: string) =>
      '处理 ' + path + ' 时发生解析错误，因此无法分析此文件。请使用 python -m py_compile 命令检查文件语法并更正无效语法。',
    updated: '更新于'
  },
  {
    name: '繁體中文',
    bundle: zhTW,
    visits: ['0 次匿名造訪', '4 次已登入造訪'],
    chartLabels: ['數量', '時間軸'],
    loggedIn: '已登入',
    warning: '1 則警告',
    heading: '語法錯誤導致部分檔案無法處理',
    parseError: (path: string) =>
      '處理 ' + path + ' 時發生剖析錯誤，因此無法分析此檔案。請使用 python -m py_compile 命令檢查檔案語法並更正無效語法。',
    updated: '更新於'
  }
])('补齐社区图、CodeQL 诊断和 Projects 列表翻译（$name）', expected => {
  const matcher = createMatcher(expected.bundle)
  let translator: Translator | undefined

  afterEach(() => {
    translator?.stop()
    translator = undefined
    document.body.replaceChildren()
    history.replaceState({}, '', '/')
  })

  it('翻译社区访问量图表标签和带动态数量的图例', () => {
    const pages = detectPages(COMMUNITY_URL)
    expect(matcher.translate('Quantity', pages)).toBe(expected.chartLabels[0])
    expect(matcher.translate('Timeline', pages)).toBe(expected.chartLabels[1])
    expect(matcher.translate('logged in', pages)).toBe(expected.loggedIn)
    expect(matcher.translate('anonymous', pages)).toBe('匿名')
    expect(matcher.translate('0 anonymous visits', pages)).toBe(expected.visits[0])
    expect(matcher.translate('4 logged in visits', pages)).toBe(expected.visits[1])
    expect(matcher.translate('4 logged in visits. Explore the graph.', pages)).toBeUndefined()
  })

  it('翻译 CodeQL 单数警告及带文件路径的语法错误诊断', () => {
    const pages = detectPages(CODE_SCANNING_URL)
    const path = 'src/i18n/write_trans_temp.py'
    const source =
      'A parse error occurred while processing ' +
      path +
      ', and as a result this file could not be analyzed. ' +
      'Check the syntax of the file using the python -m py_compile command and correct any invalid syntax.'
    expect(matcher.translate('1 warning', pages)).toBe(expected.warning)
    expect(matcher.translate(source, pages)).toBe(expected.parseError(path))
    expect(matcher.translate('Could not process some files due to syntax errors', pages)).toBeUndefined()
    expect(matcher.translate(source.replace('invalid syntax.', 'errors.'), pages)).toBeUndefined()

    history.replaceState({}, '', CODE_SCANNING_URL.pathname)
    document.body.innerHTML =
      '<toggle-message><h4 id="diagnostic">Could not process some files due to syntax errors</h4>' +
      '<div class="cs-status-message" id="detail">' +
      source +
      '</div></toggle-message>'
    translator = createTranslator({ matcher, host: window, resolvePages: () => detectPages(new URL(location.href)) })
    translator.start()

    expect(document.getElementById('diagnostic')?.textContent).toBe(expected.heading)
    expect(document.getElementById('detail')?.textContent).toBe(expected.parseError(path))
  })

  it('/projects 列表中的小写 updated 状态有对应译文', () => {
    const pages = detectPages(new URL('https://github.com/projects'))
    expect(matcher.translate('updated', pages)).toBe(expected.updated)
    expect(matcher.translate('Updated recently', pages)).toBeUndefined()
  })
})
