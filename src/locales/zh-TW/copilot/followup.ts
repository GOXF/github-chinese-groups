import type { PageDictionary } from '../../../core/types'
import { DATE_SOURCE, translateTime } from '../helpers'

/** 任务操作、筛选与通用工具状态；任务名、存储库名与工具参数始终原样保留。 */
export default {
  static: {
    'Get pull request on': '取得拉取請求',
    'Get diff on': '取得差異'
  },
  scoped: {
    'Empty value for': '值為空白的篩選條件'
  },
  regexp: [
    [/^Actions for task: (.+)$/, '任務操作：$1'],
    [/^Filter contains (\d+) issues?:$/, '篩選器有 $1 個錯誤：'],
    [/^Empty value for (.+)$/, '$1 的值為空白'],
    [/^Searching for support documents(\.{2,3})$/, '正在搜尋支援文件$1'],
    [/^Clone repository ([\w.-]+\/[\w.-]+)$/, '複製儲存庫 $1'],
    [/^Start ['’]([^'’]+)['’] MCP server$/, '啟動 MCP 伺服器「$1」'],
    [/^MCP server started successfully with (\d+) tools$/, '已啟動 MCP 伺服器，提供 $1 個工具'],
    [/^Get pull request on ([\w.-]+\/[\w.-]+)(#\d+)?$/, '取得 $1$2 的拉取請求'],
    [/^Get diff on ([\w.-]+\/[\w.-]+)(#\d+)?$/, '取得 $1$2 的差異'],
    [
      new RegExp(
        `^You will be billed (\\$[\\d,]+(?:\\.\\d+)?) today, which unlocks up to (\\$[\\d,]+(?:\\.\\d+)?) in Copilot agentic credits\\. Your next payment will be (\\$[\\d,]+(?:\\.\\d+)?) on (${DATE_SOURCE})\\.$`
      ),
      (_, amount: string, credits: string, next: string, date: string) =>
        `今天將收取 ${amount}，可取得最高 ${credits} 的 Copilot 代理式點數。下次付款金額為 ${next}，付款日期為 ${translateTime(date)}。`
    ]
  ],
  inline: [
    ['Get pull request on {}', '取得 {} 的拉取請求'],
    ['Get diff on {}', '取得 {} 的差異']
  ]
} satisfies PageDictionary
