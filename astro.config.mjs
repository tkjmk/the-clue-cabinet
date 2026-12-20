import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import stripComments from './src/integrations/strip-comments.mjs';

// Your public address. Change the fallback here (or set SITE_URL in Cloudflare)
// once you know your pages.dev address or custom domain.
const site = process.env.SITE_URL || 'https://the-clue-cabinet.pages.dev';

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [sitemap(), stripComments()],
});
