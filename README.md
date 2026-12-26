# deeptunix.com

"Coming soon" page for Deeptunix. Next.js 16, React 19, Tailwind CSS v4,
exported as a static site and served by Cloudflare Workers static assets.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run lint
npm run build
```

The finished site is written to `out/`.

## Deploy

Cloudflare builds and deploys each push to `main`:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

`wrangler.jsonc` holds the Worker name and assets folder.
`public/_headers` holds the security headers.

Because the site is a static export, features that need a server (API routes,
server actions, image optimization) are not available.
