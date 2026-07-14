// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://srcchang.github.io',
  base: '/voiback',
  i18n: {
    defaultLocale: 'zh-TW',
    locales: ['zh-TW', 'zh-CN', 'en', 'ja', 'ko'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'zh-TW',
        locales: {
          'zh-TW': 'zh-TW',
          'zh-CN': 'zh-CN',
          en: 'en',
          ja: 'ja',
          ko: 'ko',
        },
      },
      filter: (page) => page !== 'https://srcchang.github.io/voiback/',
    }),
  ],
});