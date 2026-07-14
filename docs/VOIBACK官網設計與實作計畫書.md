# VOIBACK 官網 v1 — 設計與實作計畫書

> 產出物：`voiback` repo（`git@srcchang:srcchang/voiback.git`）的官方網站 v1。
> 本文件是「先規劃、後實作」的鉅細彌遺實作藍圖，經與使用者確認三項關鍵決策後定稿。
> 部署位址：`https://srcchang.github.io/voiback/`（App Store metadata 已寫死此二 URL）。

---

## 0. Context —— 為什麼做這件事

`voiback_flutter`（sibling repo）即將上架 App Store / Google Play，其 fastlane store metadata 五語系檔案已寫死兩個網址：
`https://srcchang.github.io/voiback/`（行銷／支援）與 `https://srcchang.github.io/voiback/privacy/`（隱私權政策）。**這兩個網址目前不存在**，App 內設定頁的隱私權政策／服務條款連結也還是 TODO。

任務：從零打造 VOIBACK 官網 v1，滿足這兩個已寫死的 URL、符合《作品集網站架構技術規劃書》技術規範、視覺對齊 App 本身的暗色 cyberpunk 品牌。**不參考 `srcchang.github.io` monorepo 內的舊版 `apps/voiback`**（使用者已決定從零重建，改用 `actions/deploy-pages` 而非 peaceiris）。

三項已確認決策（本次對話）：
1. **Hero ＝ 反轉字標（純視覺 CSS-only）**，零音檔、零框架。
2. **選配區塊 ＝ 句庫分類展示 ＋ 多人輪流模式 ＋ FAQ**（不做分享/社群區）。
3. **App 尚未上架** → `voiback_flutter` fastlane metadata 那兩個 URL 仍可改。因此採**最佳做法（canonical per-locale URL）**，不做無前綴轉址 workaround（見 §5.5）。上架前 CTA 由單一 `LAUNCHED` flag 控制（見 §8）。

---

## 1. 設計方向（frontend-design 綜合）

### 1.1 設計論點（design thesis）
VOIBACK 世界裡最有代表性的東西是**「反轉」**——聲音倒過來。整站的記憶點就建立在這一個概念上，其餘一律安靜克制（符合 App design system「flat-fill + glow、無 scanline/glitch、乾淨銳利不卡通」的定位）。品牌視覺已鎖定，官網**不重新發想色票/字型**，直接沿用 App 的 design tokens（ponytail：重用既有，勿造新）。

### 1.2 Design tokens（移植自 `voiback_design_system.md`，只留 dark 值）
寫入 `src/styles/theme-tokens.css` 的 CSS custom properties：

```css
:root {
  /* 背景 / 表面 */
  --bg-primary: #0A0B14;   --bg-surface: #1A1A2E;
  --bg-elevated: #232342;  --bg-overlay: #2E2E48;
  /* Accent */
  --accent-neon: #00F5A0;  --accent-warn: #FF4D6D;
  --accent-purple: #8B5CF6; --accent-amber: #FFB020;
  --neon-dim: #0E8F66;     --purple-light: #A78BFA;
  --on-neon: #04140D;      /* neon 填色上的前景 */
  /* 文字 */
  --text-heading: #FFFFFF; --text-primary: #E6E9F2;
  --text-secondary: #8A8AA6; --text-disabled: #6B6B8A;
  /* 邊框 */
  --outline: #3A3A5A;      --outline-focus: #00F5A0;
  /* 間距（4-base）*/
  --sp-1:4px; --sp-2:8px; --sp-3:12px; --sp-4:16px; --sp-5:20px;
  --sp-6:24px; --sp-8:32px; --sp-10:40px; --sp-12:48px; --sp-16:64px;
  /* 圓角 */
  --r-sm:8px; --r-md:12px; --r-lg:16px; --r-xl:24px; --r-pill:999px;
  /* 動態 */
  --dur-fast:150ms; --dur-base:250ms; --dur-slow:350ms;
  --ease-out:cubic-bezier(0,0,.2,1); --ease-in:cubic-bezier(.4,0,1,1);
  /* Glow（唯一陰影效果：blur-only，無 offset）*/
  --glow-neon: 0 0 24px rgba(0,245,160,.45);
  --glow-warn: 0 0 20px rgba(255,77,109,.40);
  --glow-purple: 0 0 20px rgba(139,92,246,.40);
}
html { color-scheme: dark; }
body { background: var(--bg-primary); color: var(--text-primary); }
```

- **唯一的陰影＝neon glow**（blur-only `box-shadow`），套在主 CTA、Hero 字標、分數/高亮。無傳統投影、無漸層、無材質貼圖。
- 分數配色（若視覺化分數用得到）：0–39 warn、40–74 amber、75–100 neon。

### 1.3 字體（沿用品牌，非 AI 預設配對）
- **Display / 字標 / 標題**：Chakra Petch（700/600）— npm `@fontsource/chakra-petch`（只引 latin subset）。
- **數據 / 標籤 / eyebrow / 分數感字樣**：JetBrains Mono — npm `@fontsource/jetbrains-mono`。
- **內文 / CJK**：系統字型堆疊（與 App 一致，不額外打包）：
  `font-family: -apple-system, BlinkMacSystemFont, "PingFang TC", "Hiragino Sans", "Noto Sans CJK TC", "Microsoft JhengHei", system-ui, sans-serif;`
- 型階（對齊 App `AppTypography`，body 最小 16）：displayLarge 40/1.1/700、headlineLarge 28/1.2/700、titleLarge 22/1.3/600、bodyLarge 18/1.5/400、bodyMedium 16/1.5/400、label 16/1.2/600（mono）。

### 1.4 Hero —— 招牌記憶點（反轉字標，CSS-only）
整站唯一的「冒險」，其餘區塊全部安靜。

```
┌────────────────────────────────────┐
│   ◄  V O I B A C K                   │  Chakra Petch Bold, --text-heading, --glow-neon
│      V O I B A C K   ← 鏡射殘影       │  同字 transform: scaleX(-1)，--neon-dim，低透明
│                                      │
│      倒著說，誰最像？                 │  tagline（依語系）
│                                      │
│   [ 立即下載 ]   [ 看玩法 ↓ ]         │
└────────────────────────────────────┘
```

- 字標：`VOIBACK` 全大寫、Chakra Petch Bold、加 letter-spacing、white + `--glow-neon`。
- **反轉殘影**：複製一份 `VOIBACK`，`transform: scaleX(-1)`（真鏡射，非 unicode 倒字），色用 `--neon-dim`、低透明度，疊在字標後方。載入時 CSS keyframes 讓殘影「從字標後滑出／浮現」一次；`@media (prefers-reduced-motion: reduce)` 時直接呈現終態、不動畫。
- 反轉左箭頭：Lucide `chevron-left` inline SVG，`--accent-neon` + glow，置於字標前，呼應「聲音向後」隱喻（與 App icon 同一個 motif）。
- CTA：主鈕「立即下載」（neon 填色、`--on-neon` 文字、glow）＋ 次鈕「看玩法」（outline，錨點捲動到 HowItWorks）。
- 決策理由：使用者選純視覺方案 → 零音檔、零 JS 框架、零額外資產，`prefers-reduced-motion` 天然可退場。

### 1.5 版面與克制
- 單一 `max-width`（如 `--container: 72rem`）置中，區塊間用 `--sp-16` 大留白。
- **波形 motif 只當低調點綴**（section divider 或 HowItWorks 的視覺元素），不喧賓奪主。可用 inline SVG 靜態波形（neon 線 + warn 線，重疊處用 CSS `mix-blend-mode: screen` 呈現 App 那種「重疊變青白」效果）。
- 圖示一律 Lucide inline SVG（24px、細線、一致 stroke）；**不用 emoji 當 UI icon**。
- 互動元素 `cursor: pointer`、hover 用 color/opacity/glow 過渡（150–250ms），不用會位移版面的 scale。
- 可見 focus ring：`outline: 2px solid var(--outline-focus)`。

---

## 2. 技術骨架（依規劃書落地）

- **Astro 靜態站**，`astro.config.mjs`：
  - `site: 'https://srcchang.github.io'`、`base: '/voiback'`
  - i18n：`defaultLocale: 'zh-TW'`、`locales: ['zh-TW','zh-CN','en','ja','ko']`、`routing.prefixDefaultLocale: true`
  - integrations：`@astrojs/sitemap`（含 i18n hreflang、filter 排除根導向頁）
- **CSS**：vanilla CSS custom properties（`theme-tokens.css`），**不引入 Tailwind**（頁面少，不需 framework 依賴）。
- **深色專屬，不做 ThemeToggle**：`<html lang={locale} data-theme="dark">` 寫死（`lang` 依當前語系，a11y/SEO 必要）；`?theme=` query 在本站是 no-op（不解析）；`?embed=1` 照規劃書 §13 實作（隱藏 header/footer，供未來 App WebView 內嵌）。
- **部署**：規劃書 §7 GitHub Actions workflow 原樣採用（`actions/deploy-pages`，非 peaceiris）。
- 路徑規範：base path 下手寫路徑一律 `import.meta.env.BASE_URL` 前綴。內容用的點陣圖若有才走 `astro:assets` `<Image />`；本站幾乎只有 favicon/OG（放 `public/` 靜態），實務上少用到 `<Image />`。

---

## 3. 檔案結構（最終）

```
voiback/
  astro.config.mjs
  package.json / tsconfig.json / .gitignore / l10n 無關的 README.md
  public/
    favicon.ico, apple-touch-icon.png, og-default.png   # 由 voiback_flutter/assets/icon/app_icon.png 出圖
    robots.txt
  src/
    consts.ts                    # 集中常數：APP_STORE_URL / GOOGLE_PLAY_URL / SITE / LOCALES
    styles/
      theme-tokens.css           # §1.2 tokens（只留 dark 值）
      global.css                 # reset + base 排版 + embed 隱藏規則
    i18n/
      config.ts                  # locales、defaultLocale、getRelativeLocaleUrl helper、t() 取字
      locales/{zh-TW,zh-CN,en,ja,ko}.json   # 登陸頁文案 + 隱私權 + 服務條款
    layouts/
      BaseLayout.astro           # <head>：hreflang+x-default、OG/Twitter、canonical、JSON-LD、embed script、fonts、theme-tokens
    components/
      Nav.astro                  # 站名 + 語言切換（LangSwitcher 邏輯內嵌，單站不獨立元件）
      Footer.astro               # 隱私權政策／服務條款連結（embed 模式隱藏導覽）
      Hero.astro                 # §1.4 反轉字標
      HowItWorks.astro           # 玩法五步驟（見 §5.1）
      Features.astro             # 特色（波形對照、本地分數、離線即玩…）
      CategoryShowcase.astro     # 選配：句庫 6 分類
      PartyMode.astro            # 選配：多人輪流計分
      Faq.astro                  # 選配：常見問題（<details>/JSON-LD FAQPage）
      DownloadButtons.astro      # App Store / Google Play（consts.ts 常數）
      Waveform.astro             # 靜態雙波形 SVG motif（可重用於 divider）
      LegalPage.astro            # 隱私權/服務條款共用版型（目錄 + 章節）
    pages/
      404.astro
      # 無手寫 index.astro：根目錄轉址由 Astro redirectToDefaultLocale 自動產出（見 §5.4）
      [locale]/index.astro
      [locale]/privacy.astro
      [locale]/terms.astro
  .github/workflows/deploy.yml   # 規劃書 §7 原樣
```

ponytail 標記（本站刻意省略，之後要再說）：
- 不抽 `project-site-template`（YAGNI，等第二個作品站要共用元件再抽）。
- 無 ThemeToggle / localStorage / 淺色模式。
- 單一 OG 圖，不做每頁/每語系動態 OG。
- LangSwitcher 內嵌 Nav，不獨立元件。

---

## 4. i18n 內容模型

- 五語系：`zh-TW`（主稿）、`zh-CN`、`en`、`ja`、`ko`。對應 App locale：zh-TW↔zh_Hant、zh-CN↔zh_Hans、en/ja/ko 同名。
- 每語系一份 `locales/<lang>.json`，含三大塊：`landing`（各區塊文案）、`privacy`、`terms`。
- 頁面內語言連結一律用 `getRelativeLocaleUrl()`，不手拼路徑。
- **已有的品牌文案（直接入 JSON，非猜測）**：

| 鍵 | zh-TW | zh-CN | en | ja | ko |
|----|-------|-------|----|----|-----|
| tagline | 倒著說，誰最像？ | 倒着说，谁最像？ | Talk Backwards, Win the Party | 逆さ声チャレンジ | 거꾸로 말하기 챌린지 |
| appName | VOIBACK（五語系皆同） | | | | |

- Store 描述草稿（§10.2）可作登陸頁文案基礎：zh-TW/en/ja/ko 皆有，**zh-CN 店面描述草稿缺 → 需自譯**（副標 `倒着说，谁最像？` 已有）。
- 句庫 6 分類名稱五語系（App §4.3，canonical）：繞口令/擬聲詞/台語腔/驚嘆語/迷因流行語/派對用語（＋自訂）。
- **內容缺口與旗標**：
  1. zh-CN 登陸頁/店面文案需由 zh-TW 轉譯。
  2. ja / ko 文案（含法律頁）標註「建議母語者審閱」。

---

## 5. 頁面逐一規格

### 5.1 `[locale]/index.astro`（登陸頁）
區塊順序（核心 ＋ 三個選配）：
1. **Nav** — 站名字標 + 語言切換。
2. **Hero** — §1.4 反轉字標 + tagline + 立即下載/看玩法。
3. **HowItWorks** — 玩法五步驟（App §1.4 流程精簡為五步）：
   選句 → 錄原音 → 聆聽倒放 → 模仿並錄音 → App 反轉後與原音對照評分（0–100）。每步一個 Lucide 圖 + 短句。
4. **Features** — 特色卡：雙波形視覺對照（neon 原音／warn 反轉）、本地 0–100 相似度分數、離線即玩無帳號、句子庫豐富。
5. **CategoryShowcase**（選配）— 6 分類 chips/卡：繞口令・擬聲詞・台語腔・驚嘆語・迷因流行語・派對用語（＋自訂輸入）。
6. **PartyMode**（選配）— 多人輪流計分＋本局排行，主打 18–35 歲聚會/派對/桌遊夜情境。
7. **DownloadButtons** — App Store / Google Play badge（真連結）。
8. **Faq**（選配）— 3–5 題（見 §7）。
9. **Footer** — 隱私權政策／服務條款連結、回頁首。

### 5.2 `[locale]/privacy.astro` 與 `[locale]/terms.astro`
用 `LegalPage.astro` 共用版型（左側/頂部目錄 + 章節錨點），內容取自 `locales/<lang>.json` 的 `privacy`/`terms`。詳見 §6。canonical 網址為 `/voiback/<locale>/privacy/`、`/voiback/<locale>/terms/`（無無前綴版本，見 §5.5）。

### 5.3 `404.astro`
暗色風格、字標 + 反轉箭頭 motif、「頁面倒轉不見了」式文案 + 回首頁連結（用 `BASE_URL`）。

### 5.4 根目錄 `/voiback/`
**不手寫 `src/pages/index.astro`**，改依賴 Astro i18n 內建 `redirectToDefaultLocale`（`prefixDefaultLocale: true` 時預設開啟）於靜態建置產出 `dist/index.html` 轉址到 `/voiback/zh-TW/`。手寫 shim 會與內建轉址互蓋，故移除（原 §3 檔案結構的 `index.astro` 一併拿掉）。sitemap filter 排除此頁。**建置後必驗**（§13）：此為 App Store marketing/support URL 依賴的入口。

### 5.5 URL 策略（最佳做法，取代舊 workaround）
`prefixDefaultLocale: true` 下**所有**內容頁都帶語系前綴，無 `/voiback/privacy/`（無前綴）這種路由。因 App 尚未上架，fastlane metadata 可改，故採 canonical per-locale：**每個語系的 fastlane txt 各自指向對應語系的網站 URL**，不需轉址 shim、不 404、送審時顯示正確語言。對應關係（fastlane locale 資料夾 → 網站 URL）：

| fastlane locale | marketing / support_url | privacy_url |
|---|---|---|
| `en-US` | `…/voiback/en/` | `…/voiback/en/privacy/` |
| `zh-Hant` | `…/voiback/zh-TW/` | `…/voiback/zh-TW/privacy/` |
| `zh-Hans` | `…/voiback/zh-CN/` | `…/voiback/zh-CN/privacy/` |
| `ja` | `…/voiback/ja/` | `…/voiback/ja/privacy/` |
| `ko` | `…/voiback/ko/` | `…/voiback/ko/privacy/` |

更新 `voiback_flutter/ios/fastlane/metadata/<locale>/{marketing_url,support_url,privacy_url}.txt` 為此表值，是本專案的**必要 companion 任務**（見 §16）—— App 未上架，現在改零成本。

---

## 6. 隱私權政策 / 服務條款內容規格（**精準、不可捏造**）

依探索驗證的事實草擬 zh-TW 主稿，其餘語系轉譯（ja/ko 標「建議母語者審閱」）。

### 6.1 隱私權政策必含要點
- **定位（精準措辭，勿寫「完全離線」）**：App 無使用者帳號、無自架後端；核心玩法（錄音、倒放、反轉、評分）全在裝置本地完成，錄音檔存於本機暫存目錄、不上傳伺服器。但 App **仍會連網**用於下列第三方服務：
- **第三方 SDK 與用途**（版本見 pubspec，政策內不必列版本號）：
  - `google_mobile_ads`（AdMob）— 顯示廣告（橫幅／插頁）。
  - Google **UMP（User Messaging Platform）同意機制** — 於歐洲等地區顯示同意表單；**同意解析前不請求廣告**；使用者可在 App 內「隱私選項／管理同意」重新開啟同意表單（對應 `AdCubit.privacyOptionsRequired` 行為）。
  - `app_tracking_transparency`（**iOS ATT**，規劃文件漏列，此處補上）— iOS 上顯示追蹤透明度提示。
  - `firebase_analytics` — 匿名使用分析。
  - `firebase_crashlytics` — 當機/錯誤回報。
  - `firebase_remote_config` — 遠端參數設定。
  - `firebase_storage` — **可選的遠端句庫更新**（best-effort：讀取永不阻塞、失敗回退本機快取/內建資產，不影響遊玩）。
  - `purchases_flutter`（RevenueCat）— 一次性「去廣告」內購（非消耗型、永久）。
- **不蒐集**：無帳號、不要求個資註冊；麥克風僅供錄音、音檔本地處理不外傳（明確聲明）。
- 兒少：內容分級 4+ / Everyone。
- 使用者權利、聯絡方式（email 佔位，待使用者確認）、政策更新日期。

### 6.2 服務條款要點
授權範圍、免責（娛樂用途、分數為近似演算）、內購與退款依平台政策、智慧財產、準據法/聯絡方式。

### 6.3 **明確告知使用者**（實作交付時附上）
此為草稿，上架前**需親自確認法遵用字是否足夠**，特別是 AdMob 的 UMP 同意流程描述是否需對應 App 內 `AdCubit.privacyOptionsRequired` 的實際行為微調措辭；ja/ko 建議母語者審閱。

---

## 7. FAQ（選配區塊內容）
3–5 題，兼顧化解隱私疑慮與 SEO（用 `<details>` + `FAQPage` JSON-LD）：
- 需要網路嗎？→ 核心玩法離線即玩；廣告、分析與可選句庫更新會連網。
- 免費嗎？→ 免費含廣告，可一次性內購去廣告。
- 我的錄音會上傳嗎？→ 不會，錄音在裝置本地處理，不上傳伺服器。
- 支援哪些語言？→ 繁中/簡中/英/日/韓。
- 幾個人玩？→ 支援多人輪流計分，適合聚會派對。

---

## 8. Store 下載連結與上架狀態

App **尚未上架** → store 頁在正式發佈前不會 resolve（Play `details?id=` 未發佈時 404、iOS 需 App Store Connect 建立 app 記錄後才有數字 ID）。因此用單一 flag 控制 CTA，避免連到死頁：

```ts
// src/consts.ts
export const LAUNCHED = false; // 上架後改 true
export const APP_STORE_URL   = ''; // 待使用者提供 App Store 數字 ID（repo 內查無，舊站曾見 id6783258716，需確認為最終 ID）
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.src.app.voiback'; // package name 已確認，發佈後生效
```

- `DownloadButtons.astro` 行為：
  - `LAUNCHED === false` → CTA 顯示「即將上線」，badge 呈 disabled（無 href、`aria-disabled`），不 render 死連結。
  - `LAUNCHED === true` → CTA「立即下載」；**每個平台各自判斷**：該平台 URL 為空字串則不 render 該 badge（例：iOS ID 未填就只顯示 Google Play）。
- 使用者先前答「已有連結／立即下載」是在「以為已上架」前提下；前提更正為未上架後，改用此 flag 方案（最佳做法）：一旦上架，把 `LAUNCHED` 設 true、填 `APP_STORE_URL` 即切換，毋須改版型。
- iOS/Android bundle id 皆為 `com.src.app.voiback`（已驗證）。

---

## 9. 靜態資源與字體

- **favicon / apple-touch-icon / og-default**：由 `voiback_flutter/assets/icon/app_icon.png`（近黑底 + 霓虹綠聲波 + 反轉左箭頭）出圖。OG 圖 1200×630，補字標與 tagline。**出圖時 flatten 成不透明底（用 `--bg-primary #0A0B14`）** —— 來源 PNG 含 alpha，OG 透明底在部分平台會被填成黑/白。apple-touch-icon 亦須不透明。
- **字體**：`@fontsource/chakra-petch` + `@fontsource/jetbrains-mono`（npm，比從 Flutter repo 同步字檔簡單）；只引 latin subset。
- `robots.txt` + `@astrojs/sitemap`。

---

## 10. SEO 規範（規劃書 §12）

- 每語系頁 `<head>` 列全部語言 `hreflang` + `x-default`（x-default 指 zh-TW）。
- Canonical 指向頁面自身完整 URL（含 base，不指回預設語系）；`?theme=`/`?embed=` 變體 canonical 一律指無 query 原始網址。
- `@astrojs/sitemap` 開 i18n，自動產含 hreflang 的 sitemap，filter 排除根導向頁。
- JSON-LD：各頁 `SoftwareApplication`（name VOIBACK、category GameApplication/EntertainmentApplication、operatingSystem iOS/Android、免費 offers）；FAQ 區 `FAQPage`。
- `og:locale` / `og:locale:alternate` 依語系對應，用網站語系碼轉底線：`zh-TW→zh_TW`、`zh-CN→zh_CN`、`en→en`、`ja→ja`、`ko→ko`（**勿混入 App 端的 `zh_Hant`/`zh_Hans`**；hreflang 也一律用 `zh-TW`/`zh-CN` 這組 BCP-47 網站碼）。

---

## 11. 部署（規劃書 §7 原樣）

`.github/workflows/deploy.yml`：`push main` / `workflow_dispatch` 觸發，`actions/checkout@v4` → `setup-node@20` → `npm ci` → `npx astro check` → `npm run build` → `upload-pages-artifact@v3`（`./dist`）→ `deploy-pages@v4`。權限 `contents:read / pages:write / id-token:write`，`concurrency: pages`。
Repo Settings → Pages → Source 選 **"GitHub Actions"**。

---

## 12. 實作階段（建議順序）

1. **鷹架**：`npm create astro`、裝 `@astrojs/sitemap`、fontsource、設 `astro.config.mjs`（base + i18n + sitemap）、`consts.ts`、`theme-tokens.css` + `global.css`、`.gitignore`。
2. **BaseLayout + Nav + Footer**：`<head>` SEO/OG/hreflang/canonical/JSON-LD/embed script、語言切換、embed CSS 規則。先出一個空殼頁確認 base path 下 CSS/字體/連結不 404。
3. **i18n 骨架**：`config.ts` + 五語系 JSON（先塞 zh-TW，其餘先英文/佔位），登陸頁能切語系。
4. **登陸頁區塊**：Hero（反轉字標 + reduced-motion）→ HowItWorks → Features → DownloadButtons → CategoryShowcase → PartyMode → Faq → Waveform motif。
5. **法律頁**：LegalPage + privacy + terms（zh-TW 主稿內容，依 §6）。
6. **404 + 資產**：404 頁、favicon/apple-touch/og 出圖、robots.txt。
7. **文案補齊**：zh-CN 自譯、en/ja/ko 翻譯（ja/ko 標審閱）。
8. **驗證**（§13）→ push → 開 Pages → GitHub Actions → 上線驗收。
9. **Companion（跨 repo，App 未上架故現在做零成本）**：更新 `voiback_flutter` fastlane 五語系 `{marketing_url,support_url,privacy_url}.txt` 為 §5.5 表值。

（每完成一個實作 chunk，依使用者全域規範跑 `/code-review low --fix` + `/simplify`；此站無 pubspec，不涉 Flutter 驗證。）

---

## 13. 驗證方式

1. `npm install && npm run build && npm run preview`，本地逐一檢查 5 語系 ×（首頁／privacy／terms／404），確認 base path（`/voiback/`）下所有連結、圖片、CSS、字體無 404（規劃書 §8 checklist 第 5 項）。
2. 確認 `dist/index.html` 存在且轉址到 `/voiback/zh-TW/`（App Store marketing/support URL 入口，見 §5.4）。
3. 檢查 `dist/sitemap-index.xml`：含正確 hreflang（網站語系碼）、五語系網址皆 `/voiback/<locale>/...` 前綴、根導向頁已排除。
4. 抽查每個 `[locale]` 頁 `<html lang>` 正確、`?embed=1` 隱藏 header/footer、`?theme=` 為 no-op、`prefers-reduced-motion` 下 Hero 呈終態不動畫、鍵盤 focus ring 可見、色彩對比達 4.5:1（tokens 已預留）、`LAUNCHED=false` 時 DownloadButtons 無死連結。
5. Push `main` → Repo Settings → Pages → Source 選 "GitHub Actions" → 確認部署成功、`https://srcchang.github.io/voiback/` 正常且顯示正確語系。

---

## 14. v1 明確排除範圍

- 不抽 `project-site-template`（YAGNI）。
- 不做 App 截圖區（fastlane screenshots 目前空）。
- 不做分享/社群區塊（本次未選）。
- 不做自訂網域（規劃書 §9）。
- 不做淺色模式 / ThemeToggle。
- v1 網站本體不含跨 repo 改動；`voiback_flutter` fastlane URL、App 設定頁連結、`srcchang.github.io` monorepo 清理，統一列為 §16 companion 任務（fastlane 那項為送審必要，其餘待新站上線後）。

---

## 15. 待使用者提供 / 決定（實作前或實作中）

1. **App Store 數字 ID**（App 未上架、repo 內查無）—— 於 App Store Connect 建立記錄後取得；上架時填 `APP_STORE_URL` 並把 `LAUNCHED` 設 true。
2. 法律頁**聯絡 email**（政策/條款內需要）。
3. 交付後**親自確認隱私權政策法遵用字**（特別是 UMP 同意流程措辭）。
4. ja/ko 文案（含法律頁）**母語者審閱**。

---

## 16. 跨 repo companion 任務（App 未上架，現在改零成本）

- (a) **更新 `voiback_flutter` fastlane URL**（§5.5 表）：五語系 `{marketing_url,support_url,privacy_url}.txt` 改為 canonical per-locale 網站 URL。**必要**，否則送審連結指向不存在的路由。
- (b) 到 `voiback_flutter` App 把設定頁的隱私權政策/服務條款 TODO 連結接上本站 canonical URL（依 App 當前語系用 `.../voiback/<locale>/privacy/`、`.../voiback/<locale>/terms/`）。
- (c) 到 `srcchang.github.io` repo 移除 `apps/voiback` 的 monorepo 建置設定，避免兩邊搶同一 `/voiback/` 網址（待新站上線後）。
