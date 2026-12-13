// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// 在 GitHub Actions 環境自動套用 GitHub Pages 專案子路徑，本地開發則維持根路徑
const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: 'https://dj8111.github.io',
  base: isGitHubActions ? '/esun-ai-trading-guide' : '/',
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
  },
});
