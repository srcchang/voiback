# VOIBACK 官方網站建置計畫

> 本文件記錄 `voiback` repo（VOIBACK 官方網站）的規劃結論，尚未實作，供後續開發參考。

## 背景

`voiback_flutter`（sibling repo）即將上架 App Store / Google Play，其 fastlane store metadata 已經寫死兩個網址：
`https://srcchang.github.io/voiback/`（行銷/支援頁）與 `https://srcchang.github.io/voiback/privacy/`（隱私權政策）。
這兩個網址目前完全不存在，App 內設定頁的「隱私權政策」「服務條款」選項也還是 TODO 待接。

目前所在的 `voiback` repo 是空的（只有 `docs/作品集網站架構技術規劃書.md`），但 git remote 已設定好（`git@srcchang:srcchang/voiback.git`）。這個 repo 就是規劃書「多 repo」架構下 VOIBACK 專屬的作品官網 repo。

**重要背景**：探索過程中發現 `srcchang.github.io`（另一個 sibling repo）目前其實是個 monorepo，`apps/voiback/` 底下已有一份實際維護中、內容完整的舊版網站（含真實商店連結、已草擬的隱私權政策），透過 `peaceiris/actions-gh-pages` 部署到同一個 `/voiback/` 路徑。使用者已明確決定：**不參考舊內容，在這個新 repo 從零重建**（採規劃書的 `actions/deploy-pages` 部署方式，非 peaceiris）。待這個新 repo 上線後，需要另外去 `srcchang.github.io` repo 把 `apps/voiback` 從 monorepo 建置流程中移除，避免兩邊搶同一個網址（此為該 repo 的後續工作，不在本計畫範圍）。

目標：做出 VOIBACK 的官方網站 v1，滿足 App Store metadata 已經寫死的兩個 URL、符合規劃書的技術規範，視覺對齊 App 本身的暗色系 cyberpunk 品牌。

## 已確認的關鍵事實（供內容撰寫使用，非猜測）

- App 核心玩法（`voiback_flutter/docs/voiback_project_plan.md` §1.2/1.4）：選句 → 錄原音 → App 倒放播放 → 玩家模仿倒放音 → 模仿音被反轉回正向 → 與原音對照 → 0–100 相似度分數。派對/聚會情境，18–35 歲主力用戶。
- 品牌 tagline（§1.1）：zh-TW「倒著說，誰最像？」／zh-CN「倒着说，谁最像？」／en「Talk Backwards, Win the Party」／ja「逆さ声チャレンジ」／ko「거꾸로 말하기 챌린지」。
- 各語系 Store 文案已有完整草稿（§10.2），可直接作為登陸頁文案基礎。
- 品牌視覺（`voiback_flutter/docs/voiback_design_system.md`）：純暗色（無淺色模式），色票 `bgPrimary #0A0B14`／`accentNeon #00F5A0`／`accentWarn #FF4D6D`／`accentPurple #8B5CF6`／`textPrimary #E6E9F2` 等；字體 Chakra Petch（標題/字標，本地打包 Latin）+ JetBrains Mono（分數用等寬字）+ 系統字型（CJK 內文，不額外打包）；App icon 概念為近黑底 + 霓虹綠聲波 + 向左反轉箭頭。
- 語系：zh-TW / zh-CN / en / ja / ko，與規劃書 i18n 清單完全一致（`voiback_flutter/lib/l10n/app_*.arb`）。
- 第三方 SDK（`voiback_flutter/pubspec.yaml` 確認）：`google_mobile_ads`（AdMob）、`firebase_analytics`/`firebase_core`/`firebase_crashlytics`/`firebase_remote_config`/`firebase_storage`、`purchases_flutter`（RevenueCat，IAP 去廣告）。隱私權政策必須提到這些，且不可捏造未確認的細節。
- Android package name 確認為 `com.src.app.voiback`（`android/fastlane/Appfile` / `build.gradle.kts` 直接確認）。iOS App Store 數字 ID 目前只在舊網站看到 `6783258716`，本 repo 內找不到獨立來源確認 —— 先用 TODO 佔位，實作時請使用者確認後填入（連 Google Play 連結一起，用同一個常數集中管理方便之後補）。
- App 完全離線、無帳號、無自架後端 —— 隱私權政策應強調這點。

## 技術骨架（依規劃書落地）

- `astro.config.mjs`：`site: 'https://srcchang.github.io'`、`base: '/voiback'`、i18n（`defaultLocale: 'zh-TW'`, locales 五語系, `prefixDefaultLocale: true`）、`@astrojs/sitemap`（含 i18n hreflang 設定，filter 排除根導向頁）。
- CSS 用規劃書模板的做法（vanilla CSS custom properties，`theme-tokens.css`），不引入 Tailwind —— 這個站頁面不多，不需要額外的 CSS framework 依賴。
- 字體：改用 `@fontsource/chakra-petch` + `@fontsource/jetbrains-mono`（npm 套件，比從 Flutter repo 同步字體檔案簡單）。
- **深色專屬，不做 ThemeToggle**：`<html data-theme="dark">` 寫死，不做淺色模式、不做 localStorage 切換邏輯。`?theme=` query（規劃書 §13）在此站是 no-op（不解析、不分支）；`?embed=1` 仍照規劃書實作（隱藏 header/footer，供未來 App WebView 內嵌使用）。
- 部署：規劃書 §7 的 GitHub Actions workflow 原樣採用（`actions/deploy-pages`，非 peaceiris）。

## 檔案結構

```
voiback/
  astro.config.mjs
  package.json / tsconfig.json / .gitignore
  public/
    favicon.ico, apple-touch-icon.png, og-default.png   # 由 voiback_flutter/assets/icon/app_icon.png 出圖
    robots.txt
  src/
    styles/theme-tokens.css      # 移植 design_system.md 的色票（非切換版，只留 dark 值）
    i18n/
      config.ts                  # locales、defaultLocale、getRelativeLocaleUrl 用法
      locales/{zh-TW,zh-CN,en,ja,ko}.json   # 登陸頁文案 + 隱私權政策 + 服務條款文字
    layouts/
      BaseLayout.astro           # 取代規劃書 SeoHead.astro：hreflang+x-default、OG/Twitter、canonical、JSON-LD SoftwareApplication、embed script
    components/
      Nav.astro                  # 含語言切換（規劃書的 LangSwitcher 邏輯內嵌於此，單站不需獨立元件）
      Footer.astro                # 隱私權政策／服務條款連結
      Hero.astro                  # App 名稱字標 + tagline + 下載 CTA
      HowItWorks.astro            # 核心玩法五步驟圖解
      Features.astro              # 多人輪流、句子庫分類、分享功能
      DownloadButtons.astro       # App Store / Google Play 連結（含 TODO 常數）
      LegalPage.astro             # 隱私權政策/服務條款共用版型
    pages/
      404.astro
      index.astro                 # 根目錄轉址 shim → 預設語系
      [locale]/index.astro
      [locale]/privacy.astro
      [locale]/terms.astro
  .github/workflows/deploy.yml   # 規劃書 §7 原樣採用
```

## 隱私權政策 / 服務條款內容

依據上面「已確認的關鍵事實」草擬初版（強調離線、無帳號、無後端；列出 AdMob、Firebase Analytics/Crashlytics/Remote Config/Storage、RevenueCat 用途），5 語系皆需有文字（zh-TW 為主稿，其餘語系翻譯，ja/ko 標註「建議母語者審閱」）。**明確告知使用者：這是草稿，上架前需要親自確認法遵用字是否足夠，特別是 AdMob 的使用者同意流程（UMP）描述是否需要對應 App 內 `AdCubit.privacyOptionsRequired` 的行為調整措辭。**

## Store 下載連結

`DownloadButtons.astro` 用兩個常數集中管理：
```js
const APP_STORE_URL = 'TODO: 確認 App Store ID 後填入（舊站曾用 id6783258716，需使用者確認是否為正確/最終 ID）';
const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.src.app.voiback'; // package name 已在 app repo 內確認，可直接用
```
在都確認前，CTA 文字顯示「即將上線」，兩個常數清楚標記待補，不擋其他頁面上線。

## v1 明確排除範圍

- 不做 `project-site-template` repo 抽取（YAGNI，等真的有第二個作品站要共用元件時再抽）。
- 不做 App 截圖區塊（`voiback_flutter` 的 fastlane screenshots 目錄目前是空的）。
- 不做自訂網域（規劃書 §9）。
- 不做淺色模式 / ThemeToggle。
- 不處理 `srcchang.github.io` monorepo 內 `apps/voiback` 的移除 —— 待這個新站確認上線成功後另案處理。
- 不去改 `voiback_flutter` app 內 Settings 頁的隱私權政策/服務條款連結 TODO —— 待網站頁面存在後另案處理（提醒使用者這是後續必要工作）。

## 驗證方式（實作時使用）

1. `npm install && npm run build && npm run preview`，本地逐一檢查 5 語系的首頁／privacy／terms／404，確認 base path（`/voiback/`）下所有連結、圖片、CSS 沒有 404（規劃書 §8 checklist 第 5 項）。
2. 檢查 `dist/sitemap-index.xml` 內容含正確 hreflang、五語系網址皆為 `/voiback/<locale>/...` 前綴。
3. Push 到 `main`，到這個 repo 的 GitHub Settings → Pages → Source 選 "GitHub Actions"，確認 Actions 部署成功、`https://srcchang.github.io/voiback/` 可正常存取且顯示正確語系內容。
4. 後續兩項待辦（不在本計畫範圍內）：(a) 到 `srcchang.github.io` repo 移除 `apps/voiback` 的建置設定；(b) 到 `voiback_flutter` app 把 Settings 頁的隱私權政策/服務條款 TODO 連結接上這個新站的網址。
