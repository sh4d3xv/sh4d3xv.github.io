# SH4D3X

Personal developer portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Requirements

- Node.js 20 (see `.nvmrc`)
- npm

## Local development

```bash
npm ci
npm run dev
```

## Validate and build

```bash
npm run lint
npm run build
npm run preview
```

Vite writes the production site to `dist/`. No build-time environment variables or
secrets are required.

## Deploy to Cloudflare Pages

1. Push this project to a GitHub repository.
2. In Cloudflare, open **Workers & Pages** and create a Pages project connected
   to that repository.
3. Choose the production branch (`main` or `master`).
4. Use these build settings:

   | Setting | Value |
   | --- | --- |
   | Framework preset | Vite (or `None`) |
   | Root directory | `/` (repository root) |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Node.js version | `20` (read from `.nvmrc`) |

5. Save and deploy. Subsequent pushes to the production branch will trigger a
   deployment automatically. Pull requests can be previewed through Cloudflare
   Pages deployment previews.

The `public/_headers` file adds basic response security headers to the deployed
static files. No Wrangler configuration or additional deployment dependency is
needed for Git-integrated Pages deployment.

### After choosing a production domain

The current canonical, Open Graph, robots, and sitemap URLs still point to the
GitHub Pages address. Once the Cloudflare `*.pages.dev` or custom domain is
finalized, update the site URL consistently in `index.html`,
`public/robots.txt`, and `public/sitemap.xml` before treating that domain as the
canonical address.

## GitHub Pages deployment

The included GitHub Actions workflow remains enabled and deploys `dist/` on
pushes to `main` or `master`. To use Cloudflare only, disable that workflow or
turn off GitHub Pages in the repository settings; it is otherwise independent of
the Cloudflare Pages integration.
