// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';

import react from '@astrojs/react';

export default defineConfig({
  markdown: {
  shikiConfig: {
    theme: 'github-light-high-contrast',
    }
  },

  integrations: [mdx(), react()]
});
