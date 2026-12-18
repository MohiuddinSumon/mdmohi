// @ts-check
import { defineConfig } from 'astro/config';

// Static site: Cloudflare Pages serves the built `dist/` folder.
export default defineConfig({
  site: 'https://mdmohi.pages.dev', // TODO: change to your custom domain when you have one
});
