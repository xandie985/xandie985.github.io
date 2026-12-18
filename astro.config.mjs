import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://xandie985.github.io',
  output: 'static',
  markdown: {
    shikiConfig: { theme: 'github-dark-default' },
  },
});
