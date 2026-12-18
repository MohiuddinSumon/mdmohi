# MD Mohi

Personal portfolio site of Md. Mohiuddin Ahmed. Built with [Astro](https://astro.build), deployed on Cloudflare Workers (static assets).

## Edit the content

Two ways, both end up as commits in this repo, and Cloudflare redeploys on each one:

- **Admin panel:** open `https://<your-site>/admin/`, sign in with GitHub, and edit blog posts or your profile in a form. It uses [Sveltia CMS](https://sveltiacms.app), configured in `public/admin/config.yml`.
  - Easiest sign-in: create a GitHub fine-grained token with *Contents: read and write* on this repo only, and choose "Sign in with token".
  - For a normal "Sign in with GitHub" button, deploy the free [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) Worker on Cloudflare and set `base_url` in `config.yml`.
- **By hand:** profile, experience, projects, tea and newsletter settings are in `src/data/site.json`. Blog posts are Markdown files in `src/content/blog/`. Empty strings are placeholders.

## Newsletter

The newsletter runs on [Substack](https://substack.com). Create a free publication, then put its URL (for example `https://mdmohi.substack.com`) in `newsletter.substackUrl`, or in the admin panel under Site content → Newsletter. The signup form opens your Substack subscribe page with the reader's email filled in. Until the URL is set, the form shows "Coming soon".

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Analytics

[Microsoft Clarity](https://clarity.microsoft.com) is built in. Create a project for the site in Clarity, copy its project ID (Settings → Overview), and put it in `analytics.clarityId` in `src/data/site.json`, or in the admin panel under Site content → Analytics. The tag loads on every page once the ID is set, and stays off while it is empty.

## Deploy on Cloudflare

The repo is connected through Cloudflare **Workers Builds** (Workers & Pages → Create → Import a repository).

- Build command: `npm run build`. Deploy command: `npx wrangler deploy` (the defaults).
- `wrangler.toml` tells Wrangler to serve the built `dist/` folder as static assets.
- `.node-version` pins Node 22.23.5, because Astro 7 needs Node 22.23.4 or newer.
