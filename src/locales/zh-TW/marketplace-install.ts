import type { PageDictionary } from '../../core/types'

/** 僅 GitHub 應用程式安裝頁使用；市集中的動作名稱屬於發行者內容，不套用此動態標題。 */
export default {
  regexp: [[/^Install (.+)$/, '安裝 $1']]
} satisfies PageDictionary
