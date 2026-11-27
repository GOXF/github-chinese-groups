<template>
  <div class="section" data-test="groups-section">
    <TransferTools
      :import-label="t('groupsImport')"
      :export-label="t('groupsExport')"
      :disabled="!ready"
      @import="importFile"
      @export="exportFile"
    />
    <ul class="switches">
      <li>
        <UiSwitch
          :label="t('groupsEnable')"
          :checked="config.enabled"
          :disabled="!ready"
          data-test="groups-enabled"
          @change="saveConfig({ enabled: $event })"
        />
      </li>
      <li>
        <UiSwitch
          :label="t('groupsOrgs')"
          :checked="config.orgs"
          :disabled="!ready || !config.enabled"
          data-test="groups-orgs"
          @change="saveConfig({ orgs: $event })"
        />
      </li>
      <li>
        <UiSwitch
          :label="t('groupsOthers')"
          :checked="config.others"
          :disabled="!ready || !config.enabled"
          data-test="groups-others"
          @change="saveConfig({ others: $event })"
        />
      </li>
    </ul>

    <section class="section" aria-labelledby="groups-about-title">
      <h2 id="groups-about-title" class="section-title">{{ t('groupsAbout') }}</h2>
      <ul class="notes" data-test="groups-about">
        <li v-for="key in NOTES" :key="key">{{ t(key) }}</li>
      </ul>
    </section>

    <section class="section" aria-labelledby="groups-storage-title" data-test="groups-storage">
      <h2 id="groups-storage-title" class="section-title">{{ t('groupsStorage') }}</h2>
      <div class="row">
        <UiSelect
          :model-value="backendDraft"
          :options="backendOptions"
          :disabled="!storageReady || busy"
          aria-labelledby="groups-storage-title"
          data-test="groups-backend"
          @update:model-value="backendDraft = $event as GroupsBackendChoice"
        />
      </div>
      <template v-if="backendDraft === 'config-repo'">
        <div class="repo-fields">
          <label class="field">
            <span class="field-label">{{ t('groupsRepo') }}</span>
            <UiInput
              v-model="repoDraft"
              mono
              :placeholder="t('groupsRepoPlaceholder')"
              :disabled="busy"
              spellcheck="false"
              autocomplete="off"
              data-test="groups-repo"
            />
          </label>
          <label class="field">
            <span class="field-label">{{ t('groupsRepoPath') }}</span>
            <UiInput v-model="pathDraft" mono :disabled="busy" spellcheck="false" autocomplete="off" data-test="groups-repo-path" />
          </label>
          <label class="field">
            <span class="field-label">{{ t('groupsRepoBranch') }}</span>
            <UiInput v-model="branchDraft" mono :disabled="busy" spellcheck="false" autocomplete="off" data-test="groups-repo-branch" />
          </label>
        </div>
        <p class="hint">{{ t('groupsRepoHint') }}</p>
        <p class="hint hint-warn" data-test="groups-repo-public">{{ t('groupsRepoPublicNote') }}</p>
        <p v-if="!draftSettings" class="hint hint-danger" role="alert" data-test="groups-repo-invalid">{{ t('groupsRepoInvalid') }}</p>
      </template>
      <div class="row">
        <UiButton
          v-if="backendDraft === 'config-repo'"
          size="sm"
          :disabled="busy || !draftSettings"
          data-test="groups-repo-test"
          @click="testConnection"
        >
          {{ t('groupsRepoTest') }}
        </UiButton>
        <UiButton
          v-if="switchLabel"
          size="sm"
          variant="primary"
          :disabled="busy || (backendDraft === 'config-repo' && !draftSettings)"
          data-test="groups-switch"
          @click="migrate"
        >
          {{ t(switchLabel) }}
        </UiButton>
      </div>
      <p v-if="testText" class="hint" :class="{ 'hint-danger': testFailed }" role="status" data-test="groups-repo-test-result">
        {{ testText }}
      </p>
      <div v-if="asking" class="ask" role="group" data-test="groups-migrate-ask">
        <p class="ask-text">{{ askText }}</p>
        <div class="row">
          <UiButton size="sm" variant="primary" data-test="groups-migrate-merge" @click="answer('merge')">
            {{ t('groupsMigrateMerge') }}
          </UiButton>
          <UiButton size="sm" variant="danger" data-test="groups-migrate-overwrite" @click="answer('overwrite')">
            {{ t('groupsMigrateOverwrite') }}
          </UiButton>
          <UiButton size="sm" data-test="groups-migrate-cancel" @click="answer(null)">{{ t('cancel') }}</UiButton>
        </div>
        <p class="hint">{{ t('groupsMigrateExplain') }}</p>
      </div>

      <div v-if="storage.backend === 'config-repo'" class="sync" data-test="groups-sync-status">
        <h3 class="sync-title">
          {{ t('groupsSyncStatus') }}
          <span v-if="status.repo" class="mono">· {{ status.repo }}</span>
        </h3>
        <p class="hint" data-test="groups-sync-last">
          {{ status.lastSyncAt ? t('groupsSyncLast', { time: timeText(status.lastSyncAt) }) : t('groupsSyncNever') }}
        </p>
        <p class="hint" data-test="groups-sync-pending">{{ t('groupsSyncPending', { count: status.pending }) }}</p>
        <p v-if="status.readOnly" class="hint hint-warn" data-test="groups-sync-readonly">{{ t('groupsSyncReadOnly') }}</p>
        <p v-if="status.error" class="hint hint-danger" role="alert" data-test="groups-sync-error">{{ status.error.message }}</p>
        <p v-if="status.nextRetryAt" class="hint" data-test="groups-sync-retry">
          {{ t('groupsSyncRetry', { time: timeText(status.nextRetryAt), attempts: status.attempts }) }}
        </p>
        <p v-if="status.notice" class="hint hint-warn" data-test="groups-sync-notice">{{ status.notice }}</p>
        <div class="row">
          <UiButton size="sm" :disabled="busy" data-test="groups-sync-now" @click="syncNow">{{ t('groupsSyncNow') }}</UiButton>
          <template v-if="backups.length > 0">
            <span class="hint" data-test="groups-backups">{{ t('groupsBackups', { count: backups.length }) }}</span>
            <UiButton size="sm" data-test="groups-backups-download" @click="downloadBackups">{{ t('groupsBackupsDownload') }}</UiButton>
            <UiButton size="sm" data-test="groups-backups-clear" @click="clearBackups">{{ t('groupsBackupsClear') }}</UiButton>
          </template>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="groups-token-title">
      <h2 id="groups-token-title" class="section-title">{{ t('groupsToken') }}</h2>
      <div class="token">
        <UiInput
          class="token-input"
          type="password"
          mono
          :model-value="draft"
          placeholder="github_pat_…"
          :disabled="!tokenReady"
          :aria-invalid="invalid ? 'true' : undefined"
          aria-labelledby="groups-token-title"
          aria-describedby="groups-token-status"
          autocomplete="off"
          spellcheck="false"
          data-test="groups-token"
          @update:model-value="onInput"
          @change="commit"
        />
        <UiButton :disabled="!tokenReady || !saved" data-test="groups-clear-token" @click="storeToken('')">{{ t('clear') }}</UiButton>
      </div>
      <p
        id="groups-token-status"
        class="token-status"
        :class="{ 'token-status-danger': invalid }"
        role="status"
        data-test="groups-token-status"
      >
        {{ invalid ? t('groupsTokenInvalid') : saved ? t('groupsTokenSaved') : t('groupsTokenEmpty') }}
      </p>
      <p class="token-status">
        <a class="link" :href="NEW_TOKEN_URL" target="_blank" rel="noopener noreferrer">{{ t('tokenGuideOpen') }}</a>
        · {{ t('groupsTokenGuide') }}
      </p>
    </section>

    <section class="section" aria-labelledby="groups-data-title">
      <h2 id="groups-data-title" class="section-title">{{ t('groupsData') }}</h2>
      <p class="usage" data-test="groups-usage">{{ usageText }}</p>
      <p v-if="quotaText" class="usage" data-test="groups-quota">{{ quotaText }}</p>
      <div>
        <UiButton variant="danger" size="sm" :disabled="!ready || usage.owners === 0" data-test="groups-clear" @click="confirming = true">
          {{ t('groupsClear') }}
        </UiButton>
      </div>
    </section>

    <UiConfirm
      v-model:open="confirming"
      :title="t('groupsClearConfirm')"
      :confirm-label="t('groupsClear')"
      :cancel-label="t('cancel')"
      @confirm="clearAll"
    />
  </div>
</template>

<script setup lang="ts">
  import { computed, onBeforeUnmount, ref, shallowRef } from 'vue'
  import {
    DEFAULT_GROUPS_CONFIG,
    getGroupsConfig,
    groupsTokenItem,
    setGroupsConfig,
    watchGroupsConfig,
    type GroupsConfig
  } from '../../core/groups/config'
  import {
    DEFAULT_GROUPS_STORAGE,
    getGroupsStorage,
    normalizeRepoBranch,
    normalizeRepoName,
    normalizeRepoPath,
    setGroupsStorage,
    watchGroupsStorage,
    type GroupsBackendChoice,
    type GroupsStorageConfig,
    type RepoSettings
  } from '../../core/groups/config'
  import { getGroupStore, getRepoGroupStore, getSyncGroupStore, sendRepoRequest, type RepoResponse } from '../../core/groups/extension'
  import type { RepoRequest } from '../../core/groups/messages'
  import { buildExport, type ExportFile } from '../../core/groups/model'
  import { mergeOwners } from '../../core/groups/repo-merge'
  import {
    BACKUPS_KEY,
    EMPTY_STATUS,
    readBackupsValue,
    readStatusValue,
    STATUS_KEY,
    type RepoBackup,
    type RepoSyncStatus
  } from '../../core/groups/repo-store'
  import type { RepoProbe } from '../../core/groups/repo-sync'
  import { normalizeGroupsToken } from '../../core/groups/repos'
  import type { GroupStore, GroupsUsage } from '../../core/groups/store'
  import type { StorageAreaLike, StorageChange, StorageChangeEvent } from '../../core/groups/sync-store'
  import { browser } from 'wxt/browser'
  import TransferTools from '../../entrypoints/options/TransferTools.vue'
  import type { MessageKey } from '../../i18n'
  import { BACKUP_FORMAT } from '../../shared/backup'
  import { NEW_TOKEN_URL } from '../../shared/github-api'
  import { downloadText } from '../download'
  import { createToastSource } from '../toast'
  import UiButton from '../ui/UiButton.vue'
  import UiConfirm from '../ui/UiConfirm.vue'
  import UiInput from '../ui/UiInput.vue'
  import UiSelect from '../ui/UiSelect.vue'
  import UiSwitch from '../ui/UiSwitch.vue'
  import { useI18n } from '../ui-preferences'

  /**
   * 设置页的「分组」标签：开关（总开关、组织页、他人主页）、说明、读取存储库列表的令牌（只存 storage.local）、
   * 分组数据（用量、导入、导出、全部删除）。导出文件与 Repository Groups 扩展的格式相同，可互相导入；
   * 也可导入含分组的全部备份文件
   */
  const props = defineProps<{
    /** 测试用：替换存储 */
    groupStore?: GroupStore
    /** 测试用：替换两个后端与发给后台的消息 */
    syncStore?: GroupStore
    repoStore?: GroupStore
    sendRepo?: <T>(request: RepoRequest) => Promise<RepoResponse<T>>
  }>()

  const NOTES: readonly MessageKey[] = ['groupsNoteWhere', 'groupsNoteNest', 'groupsNoteStorage', 'groupsNoteAutoLoad']

  const { t } = useI18n()
  const toast = createToastSource()
  const groupStore = props.groupStore ?? getGroupStore()
  const syncStore = (): GroupStore => props.syncStore ?? getSyncGroupStore()
  const repoStore = (): GroupStore => props.repoStore ?? getRepoGroupStore()
  const sendRepo = <T,>(request: RepoRequest): Promise<RepoResponse<T>> => (props.sendRepo ?? sendRepoRequest)<T>(request)

  const config = shallowRef<GroupsConfig>(DEFAULT_GROUPS_CONFIG)
  const ready = ref(false)
  const usage = shallowRef<GroupsUsage>({ owners: 0, groups: 0, repositories: 0 })
  const confirming = ref(false)

  const saved = ref('')
  const draft = ref('')
  const tokenReady = ref(false)
  const invalid = ref(false)

  async function refreshUsage(): Promise<void> {
    try {
      usage.value = await groupStore.usage()
    } catch {
      // 读取失败时保留上次的
    }
  }

  void Promise.all([getGroupsConfig().catch(() => DEFAULT_GROUPS_CONFIG), refreshUsage()]).then(([value]) => {
    config.value = value
    ready.value = true
  })
  const unwatchConfig = watchGroupsConfig(value => (config.value = value))
  const unsubscribe = groupStore.subscribe(() => void refreshUsage())

  function adopt(value: unknown): void {
    saved.value = typeof value === 'string' ? (normalizeGroupsToken(value) ?? '') : ''
    draft.value = saved.value
    invalid.value = false
  }
  groupsTokenItem
    .getValue()
    .then(adopt, () => undefined)
    .finally(() => (tokenReady.value = true))
  const unwatchToken = groupsTokenItem.watch(adopt)

  onBeforeUnmount(() => {
    unwatchStorage()
    changes().removeListener(onLocalChange)
    unwatchConfig()
    unsubscribe()
    unwatchToken()
  })

  async function saveConfig(patch: Partial<GroupsConfig>): Promise<void> {
    try {
      config.value = await setGroupsConfig(patch)
    } catch {
      toast.show('danger', 'saveFailed')
    }
  }

  function onInput(value: string): void {
    draft.value = value
    invalid.value = false
  }

  async function storeToken(token: string): Promise<void> {
    try {
      await groupsTokenItem.setValue(token)
    } catch {
      toast.show('danger', 'saveFailed')
      return
    }
    adopt(token)
  }

  /** 失去焦点、按 Enter：空则删除；格式不符时提示，不保存 */
  async function commit(): Promise<void> {
    const text = draft.value.trim()
    if (text === saved.value) return
    if (text === '') return storeToken('')
    const token = normalizeGroupsToken(text)
    if (!token) {
      invalid.value = true
      return
    }
    await storeToken(token)
  }

  const usageText = computed(() =>
    t('groupsUsage', { owners: usage.value.owners, groups: usage.value.groups, repos: usage.value.repositories })
  )
  const quotaText = computed(() => {
    const { bytes, quotaBytes } = usage.value
    if (bytes === undefined || quotaBytes === undefined) return ''
    return t('groupsQuota', { used: (bytes / 1024).toFixed(1), quota: Math.round(quotaBytes / 1024) })
  })

  // ---- 存储方式（浏览器同步 / 配置仓库） ----

  const storage = shallowRef<GroupsStorageConfig>(DEFAULT_GROUPS_STORAGE)
  const storageReady = ref(false)
  const backendDraft = ref<GroupsBackendChoice>('chrome-sync')
  const repoDraft = ref('')
  const pathDraft = ref(DEFAULT_GROUPS_STORAGE.path)
  const branchDraft = ref(DEFAULT_GROUPS_STORAGE.branch)
  const busy = ref(false)
  const testText = ref('')
  const testFailed = ref(false)
  const status = shallowRef<RepoSyncStatus>(EMPTY_STATUS)
  const backups = shallowRef<RepoBackup[]>([])

  const backendOptions = computed(() => [
    { value: 'chrome-sync', label: t('groupsBackendSync') },
    { value: 'config-repo', label: t('groupsBackendRepo') }
  ])

  function adoptStorage(value: GroupsStorageConfig): void {
    storage.value = value
    backendDraft.value = value.backend
    repoDraft.value = value.repo
    pathDraft.value = value.path
    branchDraft.value = value.branch
  }

  /** 输入的仓库设置；写法不对时为 null */
  const draftSettings = computed<RepoSettings | null>(() => {
    const repo = normalizeRepoName(repoDraft.value)
    const path = normalizeRepoPath(pathDraft.value)
    const branch = normalizeRepoBranch(branchDraft.value)
    return repo === undefined || path === undefined || branch === undefined ? null : { repo, path, branch }
  })

  /** 需要的操作按钮：切换后端，或在配置仓库下改了仓库设置 */
  const switchLabel = computed((): MessageKey | null => {
    if (backendDraft.value !== storage.value.backend)
      return backendDraft.value === 'config-repo' ? 'groupsSwitchToRepo' : 'groupsSwitchToSync'
    if (backendDraft.value !== 'config-repo') return null
    const d = draftSettings.value
    const s = storage.value
    return d && (d.repo !== s.repo || d.path !== s.path || d.branch !== s.branch) ? 'groupsRepoApply' : null
  })

  const local = (): StorageAreaLike => browser.storage.local as unknown as StorageAreaLike
  const changes = (): StorageChangeEvent => browser.storage.onChanged as unknown as StorageChangeEvent

  async function loadSyncState(): Promise<void> {
    try {
      const items = await local().get([STATUS_KEY, BACKUPS_KEY])
      status.value = readStatusValue(items[STATUS_KEY])
      backups.value = readBackupsValue(items[BACKUPS_KEY])
    } catch {
      // 读不到时保留
    }
  }
  const onLocalChange = (diff: Record<string, StorageChange>, area: string): void => {
    if (area !== 'local') return
    if (STATUS_KEY in diff) status.value = readStatusValue(diff[STATUS_KEY]?.newValue)
    if (BACKUPS_KEY in diff) backups.value = readBackupsValue(diff[BACKUPS_KEY]?.newValue)
  }
  changes().addListener(onLocalChange)
  void loadSyncState()

  void getGroupsStorage()
    .catch(() => DEFAULT_GROUPS_STORAGE)
    .then(value => {
      adoptStorage(value)
      storageReady.value = true
      if (value.backend === 'config-repo') void sendRepo({ type: 'ghp:groups-repo', action: 'pull' })
    })
  const unwatchStorage = watchGroupsStorage(value => {
    if (!busy.value) adoptStorage(value)
    void refreshUsage()
  })

  const timeText = (at: number): string => new Date(at).toLocaleString()

  function probeText(probe: RepoProbe): string {
    const parts = [
      probe.private === true ? t('groupsRepoPrivate') : t('groupsRepoPublic'),
      probe.exists ? t('groupsRepoFileFound', { owners: probe.owners, groups: probe.groups }) : t('groupsRepoFileMissing'),
      probe.readOnly ? t('groupsRepoReadOnly') : probe.canWrite ? t('groupsRepoWritable') : t('groupsRepoNoWrite')
    ]
    return t('groupsRepoTestOk', { repo: probe.repo, detail: parts.join(' · ') })
  }

  async function probe(settings: RepoSettings): Promise<RepoProbe | null> {
    const result = await sendRepo<RepoProbe>({ type: 'ghp:groups-repo', action: 'probe', settings })
    if (!result.ok) {
      testFailed.value = true
      testText.value = result.error.message
      return null
    }
    testFailed.value = !result.data.readOnly && !result.data.canWrite
    testText.value = probeText(result.data)
    return result.data
  }

  async function testConnection(): Promise<void> {
    const settings = draftSettings.value
    if (!settings) return
    busy.value = true
    testText.value = t('groupsRepoTesting')
    testFailed.value = false
    try {
      await probe(settings)
    } finally {
      busy.value = false
    }
  }

  // 迁移时远端（目标）已有数据：询问合并 / 覆盖 / 取消
  const asking = ref(false)
  const askText = ref('')
  let answerWith: ((mode: 'merge' | 'overwrite' | null) => void) | null = null
  function ask(target: MessageKey, owners: number): Promise<'merge' | 'overwrite' | null> {
    askText.value = t('groupsMigrateAsk', { target: t(target), owners })
    asking.value = true
    return new Promise(resolve => (answerWith = resolve))
  }
  function answer(mode: 'merge' | 'overwrite' | null): void {
    asking.value = false
    answerWith?.(mode)
    answerWith = null
  }

  const ownerCount = (file: ExportFile): number => Object.keys(file.owners).length

  /** 把当前数据推到所选的后端，成功后切换（或改用新的仓库设置） */
  async function migrate(): Promise<void> {
    busy.value = true
    try {
      if (backendDraft.value === 'config-repo') await migrateToRepo()
      else await migrateToSync()
    } catch (error) {
      toast.show('danger', 'groupsMigrateFailed', { message: error instanceof Error ? error.message : String(error) })
    } finally {
      busy.value = false
      asking.value = false
    }
    await Promise.all([refreshUsage(), loadSyncState()])
  }

  async function migrateToRepo(): Promise<void> {
    const settings = draftSettings.value
    if (!settings) return
    // 来源：当前后端的数据（从浏览器同步切换，或在配置仓库之间改设置）
    const source = await (storage.value.backend === 'config-repo' ? repoStore() : syncStore()).exportAll()
    testText.value = t('groupsRepoTesting')
    testFailed.value = false
    const remote = await probe(settings)
    if (!remote) return
    let mode: 'merge' | 'overwrite' = ownerCount(source) > 0 ? 'overwrite' : 'merge'
    if (remote.owners > 0 && ownerCount(source) > 0) {
      const chosen = await ask('groupsTargetRepo', remote.owners)
      if (chosen === null) return
      mode = chosen
    }
    const result = await sendRepo<RepoSyncStatus>({ type: 'ghp:groups-repo', action: 'adopt', settings, data: source, mode })
    if (!result.ok) {
      toast.show('danger', 'groupsMigrateFailed', { message: result.error.message })
      return
    }
    await setGroupsStorage({ backend: 'config-repo', ...settings })
    adoptStorage({ backend: 'config-repo', ...settings })
    toast.show('success', 'groupsMigrateDone', { target: t('groupsTargetRepo') })
  }

  async function migrateToSync(): Promise<void> {
    const source = await repoStore().exportAll()
    const target = syncStore()
    const existing = await target.exportAll()
    if (ownerCount(source) > 0) {
      let mode: 'merge' | 'overwrite' = 'overwrite'
      if (ownerCount(existing) > 0) {
        const chosen = await ask('groupsTargetSync', ownerCount(existing))
        if (chosen === null) return
        mode = chosen
      }
      if (mode === 'overwrite') {
        await target.clearAll()
        await target.importAll(source)
      } else {
        // 合并：条目不冲突的都保留；冲突的帐户以浏览器同步中的为准，配置仓库的版本存为备份
        const merged = mergeOwners(null, source.owners, existing.owners)
        if (merged.conflicts.length > 0) {
          const at = Date.now()
          const entries: RepoBackup[] = merged.conflicts.flatMap(owner => {
            const state = source.owners[owner]
            return state ? [{ at, owner, state, reason: 'migrate' }] : []
          })
          const before = readBackupsValue((await local().get(BACKUPS_KEY))[BACKUPS_KEY])
          await local().set({ [BACKUPS_KEY]: [...entries, ...before].slice(0, 20) })
        }
        await target.importAll(buildExport(merged.owners, new Date()))
      }
    }
    const next = { ...storage.value, backend: 'chrome-sync' as const }
    await setGroupsStorage(next)
    adoptStorage(next)
    toast.show('success', 'groupsMigrateDone', { target: t('groupsTargetSync') })
  }

  async function syncNow(): Promise<void> {
    busy.value = true
    try {
      const result = await sendRepo<RepoSyncStatus>({ type: 'ghp:groups-repo', action: 'sync' })
      if (result.ok) {
        status.value = result.data
        if (result.data.error) toast.show('danger', 'groupsMigrateFailed', { message: result.data.error.message })
        else toast.show('success', 'groupsSyncDone')
      } else {
        toast.show('danger', 'groupsMigrateFailed', { message: result.error.message })
      }
    } finally {
      busy.value = false
    }
    await refreshUsage()
  }

  /** 冲突备份：每个帐户取最新的一份，存为导出格式（可在本页「导入分组」恢复） */
  function downloadBackups(): void {
    const owners: ExportFile['owners'] = {}
    for (const backup of backups.value) if (!(backup.owner in owners)) owners[backup.owner] = backup.state
    const now = new Date()
    const day = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(part => String(part).padStart(2, '0')).join('-')
    downloadText(`github-plus-groups-backup-${day}.json`, `${JSON.stringify(buildExport(owners, now), null, 2)}\n`)
  }

  async function clearBackups(): Promise<void> {
    try {
      await local().remove(BACKUPS_KEY)
      backups.value = []
    } catch {
      toast.show('danger', 'saveFailed')
    }
  }

  async function exportFile(): Promise<void> {
    try {
      const now = new Date()
      const file = await groupStore.exportAll(now)
      const day = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(part => String(part).padStart(2, '0')).join('-')
      downloadText(`github-plus-groups-${day}.json`, `${JSON.stringify(file, null, 2)}\n`)
    } catch {
      toast.show('danger', 'readFailed')
    }
  }

  /** 导入分组文件（本扩展或 Repository Groups 导出），或含分组的全部备份文件 */
  async function importFile(blob: Blob): Promise<void> {
    let raw: unknown
    try {
      raw = JSON.parse(await blob.text())
    } catch {
      toast.show('danger', 'invalidFormat')
      return
    }
    const record = typeof raw === 'object' && raw !== null ? (raw as Record<string, unknown>) : {}
    const file = record.format === BACKUP_FORMAT ? record.groups : raw
    try {
      const summary = await groupStore.importAll(file)
      toast.show('success', 'groupsImported', { owners: summary.owners, groups: summary.groups })
    } catch {
      toast.show('danger', 'invalidFormat')
    }
    await refreshUsage()
  }

  async function clearAll(): Promise<void> {
    try {
      await groupStore.clearAll()
      toast.show('success', 'groupsCleared')
    } catch {
      toast.show('danger', 'saveFailed')
    }
    await refreshUsage()
  }
</script>

<style scoped>
  .token {
    display: flex;
    gap: 8px;
  }

  .token-input {
    flex: 1 1 auto;
  }

  .token-status,
  .usage {
    margin: 0;
    font-size: 12px;
    color: var(--gcn-fg-muted);
  }

  .token-status {
    min-height: 1.5em;
  }

  .token-status-danger {
    color: var(--gcn-danger-fg);
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }

  .repo-fields {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 8px;
  }

  .field {
    display: grid;
    gap: 4px;
    min-width: 0;
  }

  .field-label,
  .hint,
  .ask-text {
    margin: 0;
    font-size: 12px;
    color: var(--gcn-fg-muted);
  }

  .hint-warn {
    color: var(--gcn-attention-fg, var(--gcn-fg-muted));
  }

  .hint-danger {
    color: var(--gcn-danger-fg);
  }

  .ask,
  .sync {
    display: grid;
    gap: 6px;
    padding: 10px 12px;
    border: 1px solid var(--gcn-border, currentColor);
    border-radius: 6px;
  }

  .ask-text {
    color: var(--gcn-fg);
  }

  .sync-title {
    margin: 0;
    font-size: 13px;
    font-weight: 600;
  }

  .mono {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-weight: 400;
  }

  .notes {
    display: grid;
    gap: 4px;
    margin: 0;
    padding-left: 24px;
  }

  .link {
    color: var(--gcn-accent);
    text-decoration: none;
  }

  .link:hover {
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }
</style>
