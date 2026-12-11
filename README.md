# Website Company Profile — PT Armada Logistik Indonesia

Vite + React + Tailwind CSS v4 + React Router. Two languages: English (default, `/`) and
Bahasa Indonesia (`/id`).

Read [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) before changing anything. It defines the folder
structure, import boundaries, and content rules.

## Scripts

| Command | Purpose |
|---|---|
| `npm run news:pull` | Download the published Insights articles from the CMS (needs `CMS_API_URL`, see below) |
| `npm run dev` | Dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve `dist/` locally |
| `npm run lint` | ESLint, including import boundary rules (must pass with 0 warnings) |
| `npm run format` | Prettier (also sorts Tailwind classes) |
| `npm run format:check` | Check formatting without changing files |

## Requirements

Node.js `^20.19.0` or `>=22.12.0` (required by Vite 8).

## Insights articles (CMS)

Articles are managed in the separate CMS (`armada-cms` repo, admin page at the CMS domain), not in
this repo. `npm run news:pull` downloads the published ones into
`src/content/news/articles.json` (git-ignored); the build needs that file. Locally, start the CMS
and run:

```bash
CMS_API_URL=http://127.0.0.1:3000 npm run news:pull   # or put CMS_API_URL=... in .env.local
```

## Deploy

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) downloads the articles from the CMS,
then runs lint, the format check and the build on every push and pull request. A push to `main`
also uploads `dist/` to the cPanel hosting over FTPS (only changed files). The CMS's **Publish to
website** button (`repository_dispatch`, type `cms-publish`) and the nightly take-down run use a
faster single job, `publish`: download the articles, build, upload, without lint and the format
check (the code on `main` passed them on its push). The browser reads the articles from
`news-data.json` (written by `scripts/prerender.js`, fetched by `src/content/news/index.js`), so an
article change uploads that file and the pages showing articles rather than the whole site.

One-time setup in GitHub → **Settings → Secrets and variables → Actions**:

| Kind | Name | Value |
|---|---|---|
| Variable | `CMS_API_URL` | Where the CMS runs, e.g. `https://cms.armada.co.id` (required: the build stops without it) |
| Variable | `FTP_SERVER` | FTP host, e.g. `ftp.armada.co.id` |
| Variable | `FTP_USERNAME` | cPanel FTP account |
| Variable | `FTP_SERVER_DIR` | Site folder on the server, ending in `/` (default `public_html/`) |
| Secret | `FTP_PASSWORD` | Password of that FTP account |

Until `FTP_SERVER` is set, the deploy step is skipped.

## Known issue: `#` in the folder path

Vite's dev server does not transform files when the project path contains `#`, so `npm run dev`
shows a blank page. Keep the project in a path without `#`.

## Where things live

- Text and data: `src/content/` (`en/`, `id/`, `shared/`); Insights articles: the CMS
- Brand tokens (colors, fonts): `src/styles/index.css`
- Routes: `src/app/router.jsx`
- Import boundary rules: `eslint.config.js`
