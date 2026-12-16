# Nordic Helios front-end prototype

A clickable front-end prototype of the new nordichelios.com, built for senior approval. Every figure, person, story and post in it is **demo content**. It is not a production site and is never indexable: every page carries `noindex, nofollow`, every response sends `X-Robots-Tag: noindex, nofollow`, and `robots.txt` disallows all crawling (PRD 2.4).

The repo follows the group monorepo layout: the site lives at `apps/web-nordichelios`, so it can later move into the group Next.js monorepo as is.

**Status:** step 1, project skeleton. English and Finnish routes, fonts and the prototype strip only. No design yet.

## Requirements

- Node.js 26.15.0 (see `.nvmrc`; run `nvm use`)
- pnpm 10.34.10 (pinned in `package.json` under `packageManager`; a newer global pnpm switches to it automatically)

## How to run

```bash
pnpm install
pnpm dev
```

Then open:

- English: http://localhost:3000/
- Finnish: http://localhost:3000/fi/

### Scripts (run from the repo root)

| Script              | What it does                                |
| ------------------- | ------------------------------------------- |
| `pnpm dev`          | Starts the dev server                       |
| `pnpm build`        | Production build                            |
| `pnpm start`        | Serves the production build                 |
| `pnpm lint`         | ESLint (Next.js core web vitals rules)      |
| `pnpm typecheck`    | Generates route types, then `tsc --noEmit`  |
| `pnpm format`       | Prettier, with Tailwind class sorting       |
| `pnpm format:check` | Prettier in check mode                      |

Each root script runs the app through `pnpm --filter web-nordichelios`.

### Install fails with EPERM on `flatted.php` (Windows)

Some endpoint-security setups block the standalone pnpm executable from writing `flatted/php/flatted.php`, a file inside an ESLint dependency. If `pnpm install` fails with `EPERM` or `Access is denied` on that file, install with the Node-based pnpm instead (PowerShell):

```powershell
$env:npm_config_manage_package_manager_versions = 'false'
npx -y pnpm@10.34.10 install
```

All other scripts then work with the normal `pnpm` command.

## Folder structure

```text
.
├── apps/
│   └── web-nordichelios/        Next.js app (App Router, TypeScript strict, Tailwind CSS v4)
│       └── src/
│           ├── app/
│           │   ├── (en)/        English root layout (<html lang="en">), pages at /
│           │   ├── (fi)/        Finnish root layout (<html lang="fi">), pages at /fi/
│           │   ├── globals.css  Tailwind entry and font variables
│           │   └── robots.ts    Disallows all crawling
│           ├── components/      Shared components (prototype strip, root document)
│           └── lib/             Fonts (next/font) and locale strings
├── docs/
│   ├── prd/                     Product requirements (current: v0.3)
│   ├── content/                 Prototype copy
│   ├── reference/               Group reference documents (local only, not committed)
│   ├── research/                Nordic B2B design research
│   └── templates/
├── package.json                 Workspace root scripts
└── pnpm-workspace.yaml
```

Each locale has its own root layout (route groups), so `<html lang>` is correct in the server-rendered HTML without middleware. Localised slugs differ per language (PRD 5.1), so pages are written per locale and share components from `src/components`.

Montserrat (500, 600) and Inter (variable) are self-hosted at build time through `next/font`, with Latin and Latin Extended subsets for ä, ö and å (PRD 4.4).

## Documents

- PRD: [docs/prd/nordic-helios-frontend-PRD-v0.3.md](docs/prd/nordic-helios-frontend-PRD-v0.3.md)
- Prototype copy: [docs/content/nordic-prototype-copy.md](docs/content/nordic-prototype-copy.md)
- Content folder: [docs/content/](docs/content/)
- Research: [docs/research/](docs/research/)

Reference documents (brand kit, delivery plan, ecosystem architecture, inspiration board) are kept locally in `docs/reference/` and are not in the repo.
