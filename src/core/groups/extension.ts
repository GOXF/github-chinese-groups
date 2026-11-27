/**
 * 在扩展里创建 GroupStore：chrome.storage.sync 后端，storage.local 作缓存（设置页、内容脚本共用）。
 * 之后增加后端时在这里按设置选择
 */
import { browser } from 'wxt/browser'
import type { GroupStore } from './store'
import { createSyncGroupStore, type StorageAreaLike, type StorageChangeEvent } from './sync-store'

let shared: GroupStore | undefined

export function getGroupStore(): GroupStore {
  shared ??= createSyncGroupStore({
    sync: browser.storage.sync as unknown as StorageAreaLike,
    local: browser.storage.local as unknown as StorageAreaLike,
    onChanged: browser.storage.onChanged as unknown as StorageChangeEvent
  })
  return shared
}
