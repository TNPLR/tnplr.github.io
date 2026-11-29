# Google Search Console 與各分頁索引改善執行方案

## 目標與執行策略

以單一網址前置字元資源 `https://tnplr.github.io/` 管理全站 Sitemap、網址審查與索引狀態，維持 GitHub Pages 靜態部署（Node 24、`npm run generate`、發布 `./.output/public`），並將 Nuxt 切換為 `ssr: true` 於建置時預先產生各頁完整 HTML。

為避免未完成頁面拖延主要教學頁的索引修復，也避免將空殼或雛形頁面送入 Sitemap 導致「軟 404」或「已檢索－目前未編入索引」，本方案拆分為兩階段執行：

- **Phase 1（立即可執行｜技術架構與已上線 10 頁收錄修復）**：完成全站 SSG 預渲染、逐頁 SEO 與 canonical、`robots.txt`／Sitemap 驗證與修正、`/` 靜態轉址至 `/cmbc/`，並讓既有的 10 個完整教學／練習頁順利進入索引。
  - `/questgen/` 維持公開存取，預渲染 HTML 加上 `noindex`，不列入 Sitemap。
  - 尚未完成內容與導覽入口的 `/bidtablegen/`、`/precision/`、`/precision/precision1nt/` 於 Phase 1 **先預渲染並加上 `noindex`、暫不列入 Sitemap**，待 Phase 2 內容備妥後再開放收錄。
- **Phase 2（內容補齊後｜擴充收錄至 13 頁）**：為 `/bidtablegen/` 補齊可用工具與說明、為 `/precision/` 與 `/precision/precision1nt/` 補齊正文與站內導覽入口後，移除 `noindex` 並同步列入 `public/sitemap.xml` 與 `public/sitemap.txt`。
- **首頁定位（已確認）**：維持 `/` 靜態重新導向至 `https://tnplr.github.io/cmbc/`（確保停用 JavaScript 時亦可轉址，並從 Sitemap 排除）。
- **分工（已確認）**：程式碼修改與本機建置／瀏覽器驗證完成後，正式站 Step 0 線上檢查及部署後的 Search Console 提交、逐頁審查與判讀由專案負責人（使用者）自行執行。

## 現況盤點與程式庫診斷（已核對原始碼與本機建置產物）

| 項目 | 實證現況 | 根因與處理方式 |
| --- | --- | --- |
| 預渲染 HTML | `nuxt.config.ts` 設為 `ssr: false`；抽查本機 `.output/public/cmbc/index.html` 與 `index.html`，僅有空殼 `<div id="__nuxt"></div>`，無 `<title>`、無 `lang`、無正文。 | 改為 `ssr: true`，讓 `npm run generate` 輸出完整靜態 HTML，並補齊 `<html lang="zh-Hant">`、獨立標題、摘要與 canonical。 |
| 標題與跨頁狀態 | `app.vue` 依賴全域 `useState('title')`（預設 `"Relay教學網"`）；除 `beginner.vue` 外，其餘頁面皆在 `onMounted()` 設定 `title.value`，而 `onMounted()` 在 SSR 階段**不會執行**。`double_topics.vue` 與 `lebensohl.vue` 標題甚至誤設為 `"CMBC 自然制"`；`precision/*.vue` 兩頁均設為 `"Precision Club"`。 | 移除跨頁 `useState('title')` 寫法，改在各頁 `<script setup>` 頂層呼叫 `useSeoMeta` / `useHead` 獨立宣告標題與摘要。另確認 `layouts/default.vue` 並未讀取 `useState('topic')`（`<h1 class="topic">` 固定顯示站名），Phase 1 不強行更動版型，僅保留 `topic` 不致影響 SSR。 |
| `/` 與 `/cmbc` 轉址 | `nuxt.config.ts` 設定 `routeRules: { "/": { redirect: "/cmbc" } }`，但本機 `.output/public/index.html` 實測仍是相同 SPA 空殼（無 `<meta http-equiv="refresh">`），須待 JS 載入才轉跳；且目標 `/cmbc` 少了結尾斜線，GitHub Pages 會再將 `/cmbc` 301 導向 `/cmbc/`。GSC 審查 `/cmbc` 曾顯示「重新導向錯誤」。 | 統一以含結尾斜線的 `/cmbc/` 作為目標與 canonical。切換 `ssr: true` 後實測 `.output/public/index.html`；若 Nitro 靜態預設仍無法產出無 JS 可用的零秒轉址，改以明確的 `pages/index.vue`（或靜態轉址頁）輸出 `<meta http-equiv="refresh" content="0; url=https://tnplr.github.io/cmbc/">`、`noindex` 與直接連結。 |
| 站內連結與結尾斜線 | `layouts/default.vue` 與文章內 `<NuxtLink>` 使用 `/cmbc`、`/beginner` 等無斜線路徑，而 `sitemap.xml`／`sitemap.txt` 使用含結尾斜線網址。 | 站內連結與 canonical 協調一致：HTML canonical 與 Sitemap 一律採含結尾斜線的絕對 HTTPS 網址；將 `routeRules` 轉址目標及 `layouts/default.vue` 主要導覽連結補齊結尾斜線（並驗證靜態路由切換正常），減少經由 301 的跳轉。 |
| 隱藏／無入口路由 | `nuxt.config.ts` 的 `nitro.prerender.routes` 僅列 `['/cmbc', '/relay']`；`/questgen`、`/bidtablegen`、`/precision`、`/precision/precision1nt` 無任何選單或頁內連結指向，開啟 crawler 也無法自動探索。 | 在 `nitro.prerender.routes` 明確列出無入口路由（及必要根路徑），確保 `npm run generate` 完整產出對應目錄的 `index.html`。 |
| Sitemap 與驗證檔 | `public/sitemap.xml` 與 `public/sitemap.txt` 目前各含 10 筆網址；`public/googlea408ee0fe30564ba.html` 已於近期移入 `public/`；`public/robots.txt` 首行為空行且缺少 `User-agent: *`／`Allow: /`；`.github/workflows/deploy.yml` 僅在推送 `master` 時部署。 | 部署後第一時間以 `curl` 驗證正式站這四個檔案的實際 HTTP 狀態與內容、確認 `master` 最新部署是否生效，並補齊 `robots.txt` 標準宣告（確保未封鎖 `/_nuxt/` 資源）。 |

## 路由與索引策略（兩階段總表）

| 路由 | 階段 | 部署與索引策略 | 備註／待補項目 |
| --- | --- | --- | --- |
| `/cmbc/`、`/beginner/`、`/natural/`、`/relay/`、`/relay/interference/`、`/relay/defense/`、`/signal/`、`/double_topics/`、`/lebensohl/` | Phase 1 | 預渲染完整正文與獨立 SEO metadata，self-canonical（含結尾斜線），納入兩份 Sitemap。 | 修正 `/double_topics/` 與 `/lebensohl/` 的獨立標題與摘要。 |
| `/story/` | Phase 1 | 預渲染練習介紹與預設第一題，self-canonical，納入兩份 Sitemap。 | 維持 `onMounted` 讀取 Cookie 還原題組，避免 SSR hydration mismatch；既有 Cookie 索引缺陷（`docs/PROJECT_CONTEXT.md` 已知風險 #2）不綁定於本次 SEO 變更。 |
| `/questgen/` | Phase 1 | 預渲染靜態頁面並輸出 `<meta name="robots" content="noindex">`，不列入 Sitemap，維持可存取與工具運作。 | 須加入 `nitro.prerender.routes` 才會產出靜態 HTML；保持 Googlebot 可擷取以讀取 `noindex`。 |
| `/` | Phase 1 | 維持靜態轉址入口至 `https://tnplr.github.io/cmbc/`，不列入 Sitemap。 | 確保停用 JavaScript 時亦可經 `<meta http-equiv="refresh">` 與連結抵達 `/cmbc/`；不設 self-canonical。 |
| `/bidtablegen/` | Phase 2（Phase 1 暫設 `noindex`） | Phase 1 加入 `nitro.prerender.routes` 並設 `noindex`、不入 Sitemap；待補齊可用工具介面與說明後，再於 Phase 2 開放索引並加入 Sitemap。 | 目前 `pages/bidtablegen.vue` 僅有 TODO 註解與空白模板。 |
| `/precision/`、`/precision/precision1nt/` | Phase 2（Phase 1 暫設 `noindex`） | Phase 1 加入 `nitro.prerender.routes` 並設 `noindex`、不入 Sitemap；待補齊正文、區分各自標題與加上站內入口後，再於 Phase 2 開放索引並加入 Sitemap。 | 目前僅為精簡雛形且兩頁標題重複、無選單連結。 |

## 詳細執行步驟

### Step 0：正式站現況診斷（由使用者與實作並行檢查）

在改動程式碼或合併部署前，建議由使用者先對線上正式站進行匿名 HTTP 與 GSC 檢查，確認先前 GSC「無法讀取 Sitemap」與「重新導向錯誤」的實際回應：

1. 確認本機變更是否已合併至 `master` 且 `.github/workflows/deploy.yml` 最近一次 `deploy` job 成功完成，並確認 GitHub repository Settings → Pages 的 Source 為 **GitHub Actions**。
2. 使用 `curl -iL`（或無痕檢視）逐一檢查：
   - `https://tnplr.github.io/sitemap.xml`（應回傳 `200`，`Content-Type` 為 XML，內容與 `public/sitemap.xml` 一致，無轉址至登入頁或 404 HTML）
   - `https://tnplr.github.io/sitemap.txt`（應回傳 `200`，UTF-8 純文字，與 `public/sitemap.txt` 一致）
   - `https://tnplr.github.io/robots.txt` 與 `https://tnplr.github.io/googlea408ee0fe30564ba.html`（應回傳 `200`）
   - `https://tnplr.github.io/`、`https://tnplr.github.io/cmbc`、`https://tnplr.github.io/cmbc/`（記錄完整 HTTP 狀態碼與 `Location` 轉址鏈）
3. 在 GSC 後台確認提交的 Sitemap 網址為小寫 `sitemap.xml`，記錄目前顯示的錯誤細節與最後讀取時間，並對 `/`、`/cmbc`、`/cmbc/` 執行「測試線上網址」留存診斷基準。

### Step 1：SSG 與路由設定改造（`nuxt.config.ts`、`app.vue`、`layouts/default.vue`、`public/robots.txt`）

1. **`nuxt.config.ts`**：
   - 將 `ssr: false` 改為 `ssr: true`。
   - 於 `app.head` 加入 `htmlAttrs: { lang: 'zh-Hant' }`，保留現有 GA4 (`G-CF4PHZ3M6F`) 與 favicon 設定。
   - 在 `nitro.prerender.routes` 明列無站內連結或關鍵路由（如 `/`、`/cmbc/`、`/relay/`、`/questgen/`、`/bidtablegen/`、`/precision/`、`/precision/precision1nt/` 等，確保全部路由產出對應 HTML）。
   - 將 `routeRules['/'].redirect` 更新為 `'/cmbc/'`（若 `ssr: true` 產生後驗證 `.output/public/index.html` 仍不含標準靜態轉址，則改用 `pages/index.vue` 明確輸出零秒 `meta refresh`、指向 `/cmbc/` 的連結與 `noindex`，避免重複或無效轉址）。
2. **`app.vue` 與 `layouts/default.vue`**：
   - `app.vue` 不再依賴 `useState('title')` 控制 `<Head><Title>`（改由各頁 `useSeoMeta` / `useHead` 獨立宣告，並可於 `nuxt.config.ts` 或 `app.vue` 設預設 fallback 標題），避免 SSG 期間跨頁狀態污染。
   - `layouts/default.vue` 的 `useState<TocElement[]>('toc', () => [])` 補上預設空陣列，並於路由切換（或進入沒有目錄的頁面）時重置，避免殘留前頁目錄。
   - 檢視 `layouts/default.vue` 導覽列的 `<NuxtLink>`，將目標路徑統一為含結尾斜線（如 `/cmbc/`、`/beginner/` 等，首頁品牌連結可評估維持 `/` 或直連 `/cmbc/`，以減少內部點擊觸發 301）。
3. **`public/robots.txt`**：
   - 移除首行多餘空白並補齊標準宣告：
     ```txt
     User-agent: *
     Allow: /

     Sitemap: https://tnplr.github.io/sitemap.xml
     ```

### Step 2：逐頁 SEO Metadata 與 SSR/Hydration 相容性調整

1. **獨立 SEO 宣告（所有頁面）**：
   - 可抽一個輕量共用 helper（例如 `composables/usePageSeo.ts`）或於各頁 `<script setup>` 頂層呼叫 `useSeoMeta` 與 `useHead`，統一輸出：
     - 獨有的繁體中文 `<title>`
     - `<meta name="description" content="...">`
     - `<link rel="canonical" href="https://tnplr.github.io/...">`（僅供索引頁設定 self-canonical；`noindex` 頁不強設他人網址為 canonical）
     - `robots: 'noindex, follow'`（僅用於 `/questgen/`，以及 Phase 1 暫時未就緒的 `/bidtablegen/`、`/precision/`、`/precision/precision1nt/`）
   - 移除各頁 `onMounted()` 內設定 `title.value` 的舊寫法（包含 `cmbc.vue`、`beginner.vue`、`natural.vue`、`signal.vue`、`double_topics.vue`、`lebensohl.vue`、`relay/index.vue`、`relay/interference.vue`、`relay/defense.vue`、`story.vue`、`questgen.vue`、`precision/*.vue`）。
2. **SSR 專用 API 與 Hydration 檢查重點**：
   - `modules/genTOC.ts`、`modules/replaceSuitSigns.ts`、`utils/markGlossaryTerms.ts`、`components/GlossaryPopup.vue`：確認所有 `document` / `window` 操作僅於 `onMounted` / `onBeforeUnmount` 或事件中執行；實測 `cmbc.vue` 與 `beginner.vue` 在 `ssr: true` 下「先 `replaceSuitSigns`、後 `markGlossaryTerms`」不會產生 hydration mismatch（註：靜態 HTML 原碼中的花色將維持 `!S`、`!H`、`!D`、`!C` 由客戶端替換，不影響文字收錄）。
   - `components/shortQuiz.vue`：實測 `reactive(new WeakMap<Quest, string>())` 在 `npm run generate` 的 SSR 階段是否能順利序列化／渲染且無 Vue 警告；若有警告則改為可於 SSR 安全初始化的資料結構（如陣列或純物件索引）。
   - `pages/story.vue`：確認預設渲染第 1 類第 1 題，`onMounted` 再讀 Cookie 切換，不引起 hydration mismatch。
   - `pages/questgen.vue`：確認加上 `noindex` 後不影響手牌計算、叫牌盒與題庫下載／複製功能。

### Step 3：Phase 1 驗收、部署與 Search Console 驗證

1. **部署前本機驗收**：
   - 使用 Node 24 執行 `npm run generate`。
   - 逐一檢查 `.output/public/<route>/index.html`：
     - 10 個公開頁皆有完整正文、`lang="zh-Hant"`、各自獨立的 `<title>`、`<meta name="description">` 與單一結尾斜線 canonical。
     - `/questgen/index.html`（及 Phase 1 暫未開放的 `/bidtablegen/`、`/precision/`、`/precision/precision1nt/`）確實輸出 `noindex`。
     - `.output/public/index.html` 確實具備無 JS 也可運作的 `/cmbc/` 轉址機制。
     - `.output/public/sitemap.xml`、`.output/public/sitemap.txt`、`.output/public/robots.txt` 與驗證檔完整存在且內容正確。
   - 以本機預覽伺服器 + 無頭／桌面瀏覽器檢查 10 個公開頁與 `/questgen/`：無 console error、無 Vue hydration mismatch 警告，確認直接載入、站內導覽、手機版目錄切換、花色替換、術語彈窗、`/beginner/` 小測驗、`/story/` 換題與解說、`/questgen/` 產生功能正常。
   - 完成調整後同步更新 `docs/PROJECT_CONTEXT.md`。
2. **部署後線上驗收與 GSC 操作（由使用者自行執行與判讀）**：
   - 合併至 `master` 並確認 GitHub Actions `build` 與 `deploy` 成功。
   - 確認正式站各路由回傳 `200`、`/` 導向 `/cmbc/`、`/cmbc` 301 導向 `/cmbc/`、不存在路徑回傳 `404`，且 `sitemap.xml`／`sitemap.txt`／`robots.txt`／驗證檔回傳 `200`。
   - 於 GSC 提交 `https://tnplr.github.io/sitemap.xml`（及比對 `sitemap.txt`），確認狀態轉為「成功」並記錄探索網址數。
   - 逐頁執行 GSC「測試線上網址」與「要求建立索引」（優先 `/cmbc/`、`/beginner/`、`/relay/` 等核心頁），建立逐頁紀錄表追蹤「正式站 HTTP 狀態 / Canonical / Sitemap / 線上測試 / 已收錄狀態」。

### Step 4：Phase 2 擴充（內容補齊後另案執行）

1. 完成 `/bidtablegen/` 的實用工具功能或完整使用說明，並決定是否加入導覽入口。
2. 擴充 `/precision/` 與 `/precision/precision1nt/` 的正文內容、區分各自標題與摘要，並在導覽選單補上入口連結。
3. 移除上述 3 頁的 `noindex`、補入自體 canonical、同步加入 `public/sitemap.xml` 與 `public/sitemap.txt`（共 13 頁）、重新部署並由使用者於 GSC 要求建立索引。

## 已確認執行決策

1. **階段切分**：採兩階段執行；Phase 1 先完成 10 個完整內容頁收錄，`/questgen/` 與尚未完成的 3 頁（`/bidtablegen/`、`/precision/`、`/precision/precision1nt/`）暫設 `noindex` 並排除於 Sitemap 之外，待內容完備後再進入 Phase 2。
2. **首頁定位**：維持 `/` 靜態重新導向至 `/cmbc/`（支援無 JS 環境轉址，不列入 Sitemap）。
3. **線上診斷與 GSC 判讀**：Step 0 線上檢查與部署後的 GSC 提交、線上測試及索引判讀均由使用者自行負責。
