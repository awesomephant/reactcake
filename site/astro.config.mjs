// @ts-check
import { defineConfig } from 'astro/config';
import {transformerRenderIndentGuides, transformerRenderLineNumber} from "@shikijs/transformers"

import mdx from '@astrojs/mdx';

import react from '@astrojs/react';

export default defineConfig({
  markdown: {
    shikiConfig: {
      theme: 'css-variables',
      defaultColor: false,
      transformers:[transformerRenderLineNumber(), transformerRenderIndentGuides()]
    },
    syntaxHighlight: {
      type: 'shiki',
  },
  },

  integrations: [mdx(), react()]
});
