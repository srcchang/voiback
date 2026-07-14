# VOIBACK 官網

Astro 多語系靜態站，介紹 VOIBACK App（錄音倒放模仿遊戲）。完整企劃見 `docs/` 下的規劃文件。

## 指令
- `npm run dev`（開發時建議背景執行：`astro dev --background`，用 `astro dev stop` / `status` / `logs` 管理）
- `npm run build` — 產出靜態檔
- `npm run preview` — 預覽 build 結果

## 架構
- `src/pages/{locale}/` — 5 語系路徑路由：`zh-TW`（預設）、`zh-CN`、`en`、`ja`、`ko`；每語系各自有 `index.astro`、`privacy.astro`、`terms.astro`
- `src/i18n/config.ts`、`src/i18n/locales/` — i18n 文案與設定
- `src/consts.ts` — 全站常數；`LAUNCHED` 旗標控制下載按鈕顯示「即將上線」或真實連結，上架後改 `true` 並填 `APP_STORE_URL`/`GOOGLE_PLAY_URL` 即可，不需改版型
- `src/components/`、`src/layouts/`、`src/lib/`、`src/styles/` — 共用元件/版型/工具/樣式
- `docs/` — 官網企劃與設計規劃文件（中文）

## 注意事項
- `og:locale` 用底線格式（`zh_TW`），與 App 端 `zh_Hant`/`zh_Hans` 命名不同，勿混用。

## 官方文件
- https://docs.astro.build
- [路由/動態頁/middleware](https://docs.astro.build/en/guides/routing/)
- [Astro 元件](https://docs.astro.build/en/basics/astro-components/)
- [i18n](https://docs.astro.build/en/guides/internationalization/)
