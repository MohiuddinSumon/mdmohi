# MD Mohi

Personal portfolio site of Md. Mohiuddin Ahmed. Built with [Astro](https://astro.build), deployed on Cloudflare Pages.

## Edit the content

Everything the site says lives in `src/data/profile.ts`. Values marked `TODO` are placeholders (photo, public email, YouTube link, bKash link, Bangla QR image).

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
