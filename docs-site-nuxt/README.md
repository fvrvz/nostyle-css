# NoStyle Documentation Site

The public documentation and showcase site for NoStyle CSS and its framework UI adapters. It is built with Nuxt 4, Nuxt Content, and Nuxt UI, then statically generated for deployment to GitHub Pages.

## Requirements

- Node.js 24 or later
- pnpm 10 or later

Install dependencies from the repository root:

```bash
pnpm install
```

## Development

Run the Nuxt development server from the repository root:

```bash
pnpm dev
```

The site is served locally with Nuxt's hot reload.

## Build and test

```bash
pnpm exec nx run docs-site-nuxt:build
pnpm exec nx run docs-site-nuxt:generate
pnpm exec playwright test
```

`generate` creates the static site in `docs-site-nuxt/.output/public`. Playwright tests run against that generated output.

## Content and assets

- `content/docs/` — CSS and UIKit guides rendered by Nuxt Content
- `app/` — pages, layouts, components, and site configuration
- `public/` — static images, fonts, and brand assets
- `e2e/` at the repository root — browser-level checks

The client brand showcase is driven by the centralized brand configuration in `app/config/`; add a brand asset there and update its entry rather than duplicating logo markup in the page.

Use the **Report a bug** action in the site header or footer to prepare a public GitHub issue draft. Review and submit it on GitHub; no repository token is exposed to the browser.

## Deployment

The `deploy-pages.yml` GitHub Actions workflow builds and deploys the generated site to GitHub Pages. Production documentation is available at [nostylecss.byfaraaz.com](https://nostylecss.byfaraaz.com).
