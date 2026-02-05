import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://adamgriffith.com',
  markdown: {
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
