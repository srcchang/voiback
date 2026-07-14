import type { Locale } from '../consts';
import zhTW from './locales/zh-TW.json';
import zhCN from './locales/zh-CN.json';
import en from './locales/en.json';
import ja from './locales/ja.json';
import ko from './locales/ko.json';

const dictionaries = { 'zh-TW': zhTW, 'zh-CN': zhCN, en, ja, ko } as const;

export function useTranslations(locale: Locale) {
  return dictionaries[locale];
}

export type Dictionary = typeof zhTW;
