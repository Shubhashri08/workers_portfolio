# Paper Harbour on Cloudflare Workers — Shubhashri Sriram

An interactive personal portfolio for **Shubhashri Sriram** (AI & Data Science), styled after a Mumbai paper waterfront. Built with React 19, Vite 7, and Framer Motion — all illustrations and assets are local, with no API keys, backend, or database required.

## Features

- **Interactive harbour scene** (`src/Harbour.jsx`): parallax waterfront with Pip the kingfisher, a clickable postbox link, and a taxi horn synthesized via the Web Audio API (`src/horn.js`).
- **Selected work & project dialogs** (`src/main.jsx`): modal detail views for *NER Logistics*, *JudicAI*, *VIGRAH AI*, and *Docker Self-Healing* (including its IEEE conference paper link).
- **Interactive Skills ferry** (`src/Skills.jsx`): six skill categories (*AI & ML*, *GenAI & Agents*, *Backend & APIs*, *Data & GIS*, *Cloud & DevOps*, *Frontend*), each paired with a lightweight interactive demo using a fictional ferry timetable.
- **Crumb mascot** (`src/Crumb.jsx`): a small walking biscuit character that follows the footer wave (`src/FooterWave.jsx`), reacts to clicks and drags, rests when idle, and can be toggled on or off.
- **Bundled résumé download**: header and About section both serve `src/assets/Shubhashri_Sriram_Resume.pdf` inline.
- **Accessible motion**: respects `prefers-reduced-motion` via Framer Motion’s `<MotionConfig reducedMotion="user">`.

## Tech Stack

- **UI**: React 19 (JSX), Framer Motion 12
- **Build & tooling**: Vite 7, custom single-file bundler (`standalone.mjs`)
- **Testing**: Node.js built-in test runner (`node --test`) + `jsdom`

## Getting Started

### Prerequisites

- Node.js `^20.19.0` or `>=22.12.0` (Node `22.12+` recommended)
- npm

### Local Development

```bash
npm ci
npm run dev
```

### Build & Test

Run `npm run build` before `npm test` — the test suite exercises the built standalone `PaperHarbour.html` bundle inside `jsdom`.

```bash
npm run build
npm test
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build production assets into `dist/` and generate `PaperHarbour.html` |
| `npm run preview` | Preview the production build in `dist/` locally |
| `npm test` | Run tests in `tests/*.test.mjs` against `PaperHarbour.html` |

> **Note:** Tests run in `jsdom` with mocked browser APIs to verify interactions and asset bundling. They do not measure visual layout or rendering.

## Project Structure

```text
.
├── index.html          # HTML entry point and page metadata
├── package.json        # Dependencies and scripts
├── standalone.mjs      # Inlines dist/ assets into standalone PaperHarbour.html
├── vite.config.js      # Vite config (relative base, un-inlined assets for standalone script)
├── src/
│   ├── main.jsx        # App layout, header, hero, work grid, dialogs, about, experience, footer
│   ├── content.js      # Portfolio copy, role, bio, projects, skills, experience, and links
│   ├── Harbour.jsx     # Waterfront hero scene, Pip, and honking taxi
│   ├── Skills.jsx      # Interactive Skills ferry and simulated timetable demos
│   ├── Crumb.jsx       # Interactive footer mascot
│   ├── FooterWave.jsx  # Shared SVG wave curve sampled by Crumb
│   ├── horn.js         # Web Audio API taxi horn synthesizer
│   ├── style.css       # Main site styles
│   ├── crumb.css       # Crumb mascot styles
│   └── assets/         # Local WebP illustrations and resume PDF
└── tests/
    └── site.test.mjs   # End-to-end DOM interaction and horn unit tests
```

## Customization

- **Copy, projects, skills, roles, and links**: edit `src/content.js`.
- **Résumé**: replace `src/assets/Shubhashri_Sriram_Resume.pdf` and rebuild — both download links update automatically.
- **Project cover art**: the first two projects use the two stacked illustrations in `src/assets/covers.webp`, in order.
- **Interactive demos**: update `src/Skills.jsx`. All ferry timetable values are fictional.
- **Scenes & mascot**: adjust `src/Harbour.jsx`, `src/Crumb.jsx`, `src/FooterWave.jsx`, and `src/horn.js`.
- **Sections & dialogs**: edit `src/main.jsx`.

## Cloudflare Workers

Use this folder as the repository root. The React app is built by Vite. Wrangler uploads only the dist directory and worker/index.js. Cloudflare serves matching static files first. The Worker handles unmatched requests. All portfolio sections use anchors on the home page.

### Local check on macOS

Use Node 22.23.3 with nvm. Wrangler 4 is fetched by npx on first use, which requires network access.

```bash
nvm use
npm ci
npm run worker:check
npm run worker:dev
```

The check builds the app, runs the tests, then performs a Wrangler dry run. The dev command starts a local Workers preview. Open the address Wrangler prints. Use Control-C to stop it.

### Deploy directly

GitHub is optional. To publish to your own Cloudflare account, run these commands from the project root.

```bash
npx --yes wrangler@4 login
npm run deploy
```

### Deploy through GitHub

Create an empty repository and push the contents of this folder. Connect that repository in Cloudflare Workers Builds. Use these settings.

| Setting | Value |
| --- | --- |
| Worker name | shubhashri-portfolio |
| Root directory | Repository root |
| Build command | npm run build && npm test |
| Deploy command | npx --yes wrangler@4 deploy |
| Node version | 22.23.3 |

If you choose a different Worker name, update the name in wrangler.jsonc to match. The app needs no secrets. Keep the local .wrangler directory, dependencies and generated builds out of Git. The résumé and its contact information are part of the public app when deployed.

[Cloudflare static assets](https://developers.cloudflare.com/workers/static-assets/) · [Workers Builds settings](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)

## Contact

- **Email**: [shubhashri494@gmail.com](mailto:shubhashri494@gmail.com)
- **LinkedIn**: [shubhashri-sriram](https://www.linkedin.com/in/shubhashri-sriram-5a05a52b7/)
- **GitHub**: [@Shubhashri08](https://github.com/Shubhashri08)
