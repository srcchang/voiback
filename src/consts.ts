export const SITE = 'https://srcchang.github.io';
export const BASE = '/voiback';

export const LOCALES = ['zh-TW', 'zh-CN', 'en', 'ja', 'ko'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'zh-TW';

// og:locale 對照（BCP-47 網站語系碼轉底線，勿與 App 端 zh_Hant/zh_Hans 混用）
export const OG_LOCALE: Record<Locale, string> = {
  'zh-TW': 'zh_TW',
  'zh-CN': 'zh_CN',
  en: 'en',
  ja: 'ja',
  ko: 'ko',
};

// App 尚未上架：LAUNCHED=false 時 DownloadButtons 顯示「即將上線」，不 render 死連結。
// 上架後：把 LAUNCHED 設 true、填入 APP_STORE_URL 即可切換，毋須改版型。
export const LAUNCHED = false;
export const APP_STORE_URL = 'https://apps.apple.com/app/id6783258716';
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.src.app.voiback';
