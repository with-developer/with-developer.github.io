import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://with-developer.github.io',
  trailingSlash: 'always',
  // Keep the single space between inline elements, as in plain HTML.
  compressHTML: true,
});
