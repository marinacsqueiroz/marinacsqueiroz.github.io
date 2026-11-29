# Marina Lucchesi — Portfolio

Personal portfolio built with Vite, React and TypeScript, deployed to GitHub Pages.

## Stack

- [Vite](https://vite.dev) + React + TypeScript
- Plain CSS with design tokens (light/dark follow the system automatically)
- Bilingual (EN/PT) content, all copy in `src/content.ts`
- Deployed by GitHub Actions (`.github/workflows/deploy.yml`) on every push to `main`

## Development

```bash
npm install
npm run dev      # start the dev server
npm run build     # type-check and build to dist/
npm run preview   # preview the production build locally
```

## Updating content

All text (experience, projects, stats, skills) lives in `src/content.ts`, in English and
Portuguese side by side. Update the CV details there — no need to touch the components.

## Deployment

GitHub Pages is configured to serve from the `gh-pages` build produced by the included
workflow. Enable it once under **Settings → Pages → Build and deployment → GitHub Actions**.
