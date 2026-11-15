import { defineCollection } from "astro:content";
import { file } from "astro/loaders";

const typedoc = defineCollection({
  loader: file("./src/content/typedoc.json", { parser: (s) => JSON.parse(s).children }),
});

export const collections = { typedoc };
