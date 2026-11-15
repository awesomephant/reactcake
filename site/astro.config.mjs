// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import {
  transformerRenderIndentGuides,
  transformerRenderLineNumber,
} from "@shikijs/transformers";

import mdx from "@astrojs/mdx";

import react from "@astrojs/react";

export default defineConfig({
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Areal",
      cssVariable: "--font-areal",
      options: {
        variants: [
          {
            weight: "100 900",
            style: "normal",
            src: ["./src/assets/ABCArealVariable.woff2"],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Areal Mono",
      cssVariable: "--font-areal-mono",
      options: {
        variants: [
          {
            weight: "100 900",
            style: "normal",
            src: ["./src/assets/ABCArealMonoVariable.woff2"],
          },
        ],
      },
    },
  ],
  markdown: {
    shikiConfig: {
      theme: "css-variables",
      defaultColor: false,
    },
    syntaxHighlight: {
      type: "shiki",
    },
  },

  integrations: [mdx(), react()],
});
