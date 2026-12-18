# MD Mohi

Personal portfolio site of Md. Mohiuddin Ahmed. Built with [Astro](https://astro.build), deployed on Cloudflare Pages.

## Edit the content

Two ways, both end up as commits in this repo, and Cloudflare Pages redeploys on each one:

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

## Deploy on Cloudflare Pages

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick `mdmohi`.
2. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
3. Environment variable `NODE_VERSION` = `22` if the build complains about Node.
