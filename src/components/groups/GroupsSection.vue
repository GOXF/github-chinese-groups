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
  import { getGroupStore } from '../../core/groups/extension'
  import { normalizeGroupsToken } from '../../core/groups/repos'
  import type { GroupStore, GroupsUsage } from '../../core/groups/store'
  import TransferTools from '../../entrypoints/options/TransferTools.vue'
  import type { MessageKey } from '../../i18n'
  import { BACKUP_FORMAT } from '../../shared/backup'
  import { NEW_TOKEN_URL } from '../../shared/github-api'
  import { downloadText } from '../download'
  import { createToastSource } from '../toast'
  import UiButton from '../ui/UiButton.vue'
  import UiConfirm from '../ui/UiConfirm.vue'
  import UiInput from '../ui/UiInput.vue'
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
  }>()

  const NOTES: readonly MessageKey[] = ['groupsNoteWhere', 'groupsNoteNest', 'groupsNoteStorage', 'groupsNoteAutoLoad']

  const { t } = useI18n()
  const toast = createToastSource()
  const groupStore = props.groupStore ?? getGroupStore()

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
