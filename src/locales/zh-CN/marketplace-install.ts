import type { PageDictionary } from '../../core/types'

/** 仅 GitHub 应用安装页使用；市场里的 Action 名属于发布者内容，不能套用此动态标题。 */
export default {
  regexp: [[/^Install (.+)$/, '安装 $1']]
} satisfies PageDictionary
