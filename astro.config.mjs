// @ts-check

import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sourceInfoIntegration from './src/plugins/source-info-integration.mjs';
import sitemap from '@astrojs/sitemap';
import b12Context from './src/b12Context.json';
import path from 'node:path';

import node from '@astrojs/node';

// Enable source info in build when BUILD_DEV environment variable is set
const enableSourceInfo = process.env.BUILD_DEV === 'true';

// https://astro.build/config
const config = {
  output: 'server',
  adapter: node({
    mode: 'standalone'
  }),
  integrations: [
      react(),
      sourceInfoIntegration({
          enabled: enableSourceInfo,
          hideToolbar: true
      })
  ],
  vite: {
      plugins: [tailwindcss()],
      resolve: {
          alias: {
              '@/components': path.resolve('./src/component'),
              '@/lib': path.resolve('./src/lib'),
              '@/hooks': path.resolve('./src/hooks'),
          }
      }
  },
  // Disable toolbar in dev mode when using build-dev
  devToolbar: {
      enabled: !enableSourceInfo
  }
};

const { website_url = null } = b12Context

if (website_url) {
  config.integrations.push(sitemap(
    {
      lastmod: new Date(),
    }
  ));
  config['site'] = website_url
}

// https://astro.build/config
export default defineConfig(config)
