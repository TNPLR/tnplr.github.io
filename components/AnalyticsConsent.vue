<script setup lang="ts">
type ConsentChoice = 'accepted' | 'rejected'

const measurementId = 'G-CF4PHZ3M6F'
const disableKey = `ga-disable-${measurementId}` as const
const choice = useCookie<ConsentChoice | null>('analytics-consent-v1', {
  default: () => null,
  maxAge: 60 * 60 * 24 * 180,
  path: '/',
  sameSite: 'lax',
})
const ready = ref(false)
const settingsOpen = ref(false)
let analyticsWindow: (Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  [disableKey]?: boolean
}) | undefined

function startAnalytics() {
  if (analyticsWindow) return
  analyticsWindow = window
  const dataLayer = (analyticsWindow.dataLayer ??= [])
  analyticsWindow.gtag = function () {
    dataLayer.push(arguments)
  }
  const gtag = analyticsWindow.gtag

  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  gtag('consent', 'update', { analytics_storage: 'granted' })
  gtag('js', new Date())
  gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.append(script)
}

async function saveChoice(value: ConsentChoice) {
  if (value === 'rejected' && analyticsWindow) {
    analyticsWindow[disableKey] = true
  }
  choice.value = value
  settingsOpen.value = false

  if (value === 'accepted') {
    startAnalytics()
    return
  }

  for (const cookie of document.cookie.split(';')) {
    const name = cookie.trim().split('=')[0]
    if (name === '_ga' || name?.startsWith('_ga_')) {
      document.cookie = `${name}=; Max-Age=0; Path=/`
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${location.hostname}`
    }
  }
  if (analyticsWindow) {
    await nextTick()
    location.reload()
  }
}

onMounted(() => {
  ready.value = true
  if (choice.value === 'accepted') startAnalytics()
})
</script>

<template>
  <aside v-if="ready" class="analytics-consent" aria-label="隱私設定">
    <button
      v-if="choice === 'accepted' || choice === 'rejected'"
      type="button"
      aria-controls="analytics-settings"
      :aria-expanded="settingsOpen"
      @click="settingsOpen = !settingsOpen"
    >
      隱私設定
    </button>
    <section
      v-if="settingsOpen || (choice !== 'accepted' && choice !== 'rejected')"
      id="analytics-settings"
      aria-labelledby="analytics-title"
    >
      <h2 id="analytics-title">網站流量分析</h2>
      <p>同意後，本站會使用 Google Analytics Cookie，並將頁面瀏覽等資訊傳送給 Google，用於統計網站使用情形。拒絕分析仍可閱讀文章及做練習。</p>
      <p>本站會記住你的選擇 180 天，你可隨時透過「隱私設定」變更選擇。</p>
      <p v-if="choice === 'accepted'">目前已同意分析。</p>
      <p v-if="choice === 'rejected'">目前已拒絕分析。</p>
      <div class="analytics-actions">
        <button type="button" @click="saveChoice('rejected')">
          {{ choice === 'accepted' ? '撤回同意' : '拒絕分析' }}
        </button>
        <button type="button" @click="saveChoice('accepted')">接受分析</button>
      </div>
    </section>
  </aside>
</template>

<style scoped>
.analytics-consent {
  position: fixed;
  z-index: 20;
  inset-inline-start: 1rem;
  inset-block-end: 1rem;
  max-width: min(26rem, calc(100vw - 2rem));
  color: #222;
  font-size: 1rem;
}

.analytics-consent section {
  background: white;
  border: 1px solid #767676;
  border-radius: .5rem;
  box-shadow: 0 .2rem .8rem #0002;
  margin-top: .4rem;
  padding: 1rem;
  max-height: 65dvh;
  overflow: auto;
}

.analytics-consent h2 {
  font-size: 1.15rem;
  margin: 0;
}

.analytics-actions {
  display: flex;
  flex-wrap: wrap;
  gap: .5rem;
}

.analytics-consent button {
  background: white;
  color: #222;
  border: 1px solid #767676;
  border-radius: .3rem;
  padding: .4rem .75rem;
  font: inherit;
  cursor: pointer;
}

@media print {
  .analytics-consent { display: none; }
}
</style>
