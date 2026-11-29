<template>
  <div class="app-login" data-test="groups-app-login">
    <template v-if="record">
      <p class="hint" role="status" data-test="groups-app-status">
        {{ record.login ? t('groupsAppSignedInAs', { login: record.login }) : t('groupsAppSignedIn') }}
      </p>
      <p class="hint">{{ t('groupsAppReposHint') }}</p>
      <div class="row">
        <UiButton size="sm" :href="installUrl" target="_blank" rel="noopener noreferrer" data-test="groups-app-install">
          {{ t('groupsAppInstall') }}
        </UiButton>
        <UiButton size="sm" data-test="groups-app-signout" @click="signOut">{{ t('groupsAppSignOut') }}</UiButton>
      </div>
    </template>
    <template v-else-if="phase.kind === 'waiting'">
      <p class="hint">{{ t('groupsAppEnterCode') }}</p>
      <p class="code mono" data-test="groups-app-code">{{ phase.code.userCode }}</p>
      <div class="row">
        <UiButton size="sm" variant="primary" data-test="groups-app-open" @click="openVerification">
          {{ t('groupsAppCopyOpen') }}
        </UiButton>
        <UiButton size="sm" data-test="groups-app-cancel" @click="cancel">{{ t('cancel') }}</UiButton>
      </div>
      <p class="hint" role="status" data-test="groups-app-waiting">{{ t('groupsAppWaiting') }}</p>
    </template>
    <template v-else>
      <div class="row">
        <UiButton
          size="sm"
          variant="primary"
          :disabled="phase.kind === 'requesting' || !loaded"
          data-test="groups-app-signin"
          @click="start"
        >
          {{ phase.kind === 'requesting' ? t('groupsAppRequesting') : t('groupsAppSignIn') }}
        </UiButton>
      </div>
      <p class="hint">{{ t('groupsAppHint') }}</p>
      <p v-if="phase.kind === 'error'" class="hint" role="status" data-test="groups-app-error">{{ phase.message }}</p>
    </template>
  </div>
</template>

<script setup lang="ts">
  import { onBeforeUnmount, ref, shallowRef } from 'vue'
  import {
    AppAuthError,
    appInstallUrl,
    groupsAppAuthItem,
    pollDeviceToken,
    readAppAuthRecord,
    requestDeviceCode,
    toAppAuthRecord,
    type AppAuthRecord,
    type AuthFetch,
    type DeviceCode
  } from '../../core/groups/app-auth'
  import { rememberGithubLogin } from '../../core/groups/config'
  import UiButton from '../ui/UiButton.vue'
  import { useI18n } from '../ui-preferences'

  /**
   * 「用 GitHub 登录」：设备码登录。设置页掌握轮询节奏（后台不必常驻），拿到令牌后存 local:groupsAppAuth；
   * 之后只有后台在用前刷新。与精细令牌并存，登录优先
   */
  const props = defineProps<{
    /** 测试用：替换网络请求与计时 */
    fetch?: AuthFetch
    openTab?: (url: string) => void
  }>()

  const emit = defineEmits<{ 'signed-in': [] }>()
  const { t } = useI18n()
  const installUrl = appInstallUrl()
  const doFetch: AuthFetch = props.fetch ?? ((url, init) => fetch(url, init))

  type Phase =
    | { kind: 'idle' }
    | { kind: 'requesting' }
    | { kind: 'waiting'; code: DeviceCode }
    | { kind: 'error'; message: string }

  const phase = shallowRef<Phase>({ kind: 'idle' })
  const record = shallowRef<AppAuthRecord | null>(null)
  const loaded = ref(false)
  let seq = 0
  let timer: ReturnType<typeof setTimeout> | undefined

  void groupsAppAuthItem
    .getValue()
    .then(value => (record.value = readAppAuthRecord(value)), () => undefined)
    .finally(() => (loaded.value = true))
  const unwatch = groupsAppAuthItem.watch(value => (record.value = readAppAuthRecord(value)))

  onBeforeUnmount(() => {
    seq++
    clearTimeout(timer)
    unwatch()
  })

  function messageOf(error: unknown): string {
    if (error instanceof AppAuthError) return error.message
    return error instanceof Error ? error.message : String(error)
  }

  async function start(): Promise<void> {
    const mine = ++seq
    clearTimeout(timer)
    phase.value = { kind: 'requesting' }
    try {
      const code = await requestDeviceCode(doFetch)
      if (mine !== seq) return
      phase.value = { kind: 'waiting', code }
      schedule(mine, code, code.interval, Date.now() + code.expiresIn * 1000)
    } catch (error) {
      if (mine === seq) phase.value = { kind: 'error', message: messageOf(error) }
    }
  }

  function schedule(mine: number, code: DeviceCode, interval: number, deadline: number): void {
    timer = setTimeout(() => void poll(mine, code, interval, deadline), interval * 1000)
  }

  async function poll(mine: number, code: DeviceCode, interval: number, deadline: number): Promise<void> {
    if (mine !== seq) return
    if (Date.now() > deadline) {
      phase.value = { kind: 'error', message: t('groupsAppExpired') }
      return
    }
    try {
      const result = await pollDeviceToken(doFetch, code.deviceCode, interval)
      if (mine !== seq) return
      if (result.kind === 'pending') return schedule(mine, code, result.interval, deadline)
      if (result.kind === 'error') {
        phase.value = { kind: 'error', message: result.message }
        return
      }
      const login = await whoami(result.grant.accessToken)
      if (mine !== seq) return
      if (login) await rememberGithubLogin(login).catch(() => undefined)
      await groupsAppAuthItem.setValue(toAppAuthRecord(result.grant, Date.now(), login))
      record.value = readAppAuthRecord(await groupsAppAuthItem.getValue())
      phase.value = { kind: 'idle' }
      emit('signed-in')
    } catch (error) {
      if (mine !== seq) return
      // 网络临时出错：继续等（不超过验证码的有效期）
      if (error instanceof AppAuthError && error.code === 'network') return schedule(mine, code, interval, deadline)
      phase.value = { kind: 'error', message: messageOf(error) }
    }
  }

  async function whoami(token: string): Promise<string | null> {
    try {
      const res = await doFetch('https://api.github.com/user', {
        method: 'GET',
        headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28' }
      })
      if (!res.ok) return null
      const login = ((await res.json()) as { login?: unknown } | null)?.login
      return typeof login === 'string' ? login : null
    } catch {
      return null
    }
  }

  function openVerification(): void {
    if (phase.value.kind !== 'waiting') return
    const { userCode, verificationUri } = phase.value.code
    void navigator.clipboard?.writeText(userCode).catch(() => undefined)
    if (props.openTab) props.openTab(verificationUri)
    else window.open(verificationUri, '_blank', 'noopener')
  }

  function cancel(): void {
    seq++
    clearTimeout(timer)
    phase.value = { kind: 'idle' }
  }

  async function signOut(): Promise<void> {
    cancel()
    await groupsAppAuthItem.setValue(null)
  }
</script>

<style scoped>
  .app-login {
    display: grid;
    gap: 6px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }

  .hint {
    margin: 0;
    font-size: 12px;
    color: var(--gcn-fg-muted);
  }

  .code {
    margin: 0;
    font-size: 22px;
    font-weight: 600;
    letter-spacing: 0.15em;
  }

  .mono {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  }
</style>
