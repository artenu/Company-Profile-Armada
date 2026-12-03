# Website Company Profile — PT Armada Logistik Indonesia

Vite + React + Tailwind CSS v4 + React Router. Two languages: English (default, `/`) and
Bahasa Indonesia (`/id`).

Read [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) before changing anything. It defines the folder
structure, import boundaries, and content rules.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve `dist/` locally |
| `npm run lint` | ESLint, including import boundary rules (must pass with 0 warnings) |
| `npm run format` | Prettier (also sorts Tailwind classes) |
| `npm run format:check` | Check formatting without changing files |

## Requirements

Node.js `^20.19.0` or `>=22.12.0` (required by Vite 8).

## Deploy

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs lint, the format check and the
build on every push and pull request. A push to `main` also uploads `dist/` to the cPanel hosting
over FTPS (only changed files).

One-time setup in GitHub → **Settings → Secrets and variables → Actions**:

| Kind | Name | Value |
|---|---|---|
| Variable | `FTP_SERVER` | FTP host, e.g. `ftp.armada.co.id` |
| Variable | `FTP_USERNAME` | cPanel FTP account |
| Variable | `FTP_SERVER_DIR` | Site folder on the server, ending in `/` (default `public_html/`) |
| Secret | `FTP_PASSWORD` | Password of that FTP account |

Until `FTP_SERVER` is set, the deploy step is skipped.

## Known issue: `#` in the folder path

Vite's dev server does not transform files when the project path contains `#`, so `npm run dev`
shows a blank page. Keep the project in a path without `#`.

## Where things live

- Text and data: `src/content/` (`en/`, `id/`, `shared/`, `news/`)
- Brand tokens (colors, fonts): `src/styles/index.css`
- Routes: `src/app/router.jsx`
- Import boundary rules: `eslint.config.js`
