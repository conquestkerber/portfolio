# Deployment

- **Platform:** Vercel (free plan). Import the GitHub repository; Vercel detects Vite.
- **Build command:** `npm run build` · **Output:** `dist` · **Install:** `npm ci` (defaults).
- **SPA fallback:** `vercel.json` rewrites every non-file path to `/index.html`, so direct links and
  refresh work on every route. Files in `public/` (CV, favicon) are served as they are.
- **Lockfile:** every `resolved` URL must point to `https://registry.npmjs.org/`. A private
  registry URL would break the install on Vercel and GitHub Actions.
- **Domain:** free `*.vercel.app` subdomain first; `stefanmladenovic.dev` can be added later in the
  Vercel project settings without code changes.
- **Environment variables:** none.
