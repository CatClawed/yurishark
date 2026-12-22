// @ts-check

import { SITE_URL } from '@app/consts';
import { boxes } from '@app/utils/boxes';
import { externalLinks } from '@app/utils/external-links';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import path from 'path';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
   markdown: {
    processor: satteri(
      {
        features: { directive: true },
        mdastPlugins: [boxes],
        hastPlugins: [externalLinks],
      }
    ),
  },
  vite: {
    resolve: {
      alias: {
        '@components': path.resolve('./src/components'),
        '@layouts': path.resolve('./src/layouts'),
        '@styles': path.resolve('./src/styles'),
        '@app': path.resolve('./src'),
      }
    }
  }
});
