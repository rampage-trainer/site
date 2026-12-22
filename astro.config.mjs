import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rampagetrainer.net',
  output: 'static',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  // Keep scripts and fonts in files: the security policy in vercel.json blocks inline ones.
  vite: { build: { assetsInlineLimit: 0 } },
});
