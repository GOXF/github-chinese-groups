import type { PageDictionary } from '../../../core/types'
import { DATE_SOURCE, translateTime } from '../helpers'

/** 任务操作、筛选与通用工具状态；任务名、存储库名与工具参数始终原样保留。 */
export default {
  static: {
    'Get pull request on': '获取拉取请求',
    'Get diff on': '获取差异'
  },
  scoped: {
    'Empty value for': '值为空的筛选条件'
  },
  regexp: [
    [/^Actions for task: (.+)$/, '任务操作：$1'],
    [/^Filter contains (\d+) issues?:$/, '筛选器有 $1 处错误：'],
    [/^Empty value for (.+)$/, '$1 的值为空'],
    [/^Searching for support documents(\.{2,3})$/, '正在搜索支持文档$1'],
    [/^Clone repository ([\w.-]+\/[\w.-]+)$/, '克隆存储库 $1'],
    [/^Start ['’]([^'’]+)['’] MCP server$/, '启动 MCP 服务器“$1”'],
    [/^MCP server started successfully with (\d+) tools$/, 'MCP 服务器已启动，提供 $1 个工具'],
    [/^Get pull request on ([\w.-]+\/[\w.-]+)(#\d+)?$/, '获取 $1$2 的拉取请求'],
    [/^Get diff on ([\w.-]+\/[\w.-]+)(#\d+)?$/, '获取 $1$2 的差异'],
    [
      new RegExp(
        `^You will be billed (\\$[\\d,]+(?:\\.\\d+)?) today, which unlocks up to (\\$[\\d,]+(?:\\.\\d+)?) in Copilot agentic credits\\. Your next payment will be (\\$[\\d,]+(?:\\.\\d+)?) on (${DATE_SOURCE})\\.$`
      ),
      (_, amount: string, credits: string, next: string, date: string) =>
        `今天将收取 ${amount}，可获得最高 ${credits} 的 Copilot 智能体额度。下次付款金额为 ${next}，付款日期为 ${translateTime(date)}。`
    ]
  ],
  inline: [
    ['Get pull request on {}', '获取 {} 的拉取请求'],
    ['Get diff on {}', '获取 {} 的差异']
  ]
} satisfies PageDictionary
