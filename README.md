<div align="center">

# ⚡ vite-tailwind-fsd-template

**Vue 3.5 · Vite 8 · Tailwind CSS v4 · Feature-Sliced Design · TypeScript · PWA**

[![Vue](https://img.shields.io/badge/Vue-3.5-42b883?style=flat-square&logo=vuedotjs&logoColor=white)](https://vuejs.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vitest](https://img.shields.io/badge/Vitest-5-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev)
[![pnpm](https://img.shields.io/badge/pnpm-12-F69220?style=flat-square&logo=pnpm&logoColor=white)](https://pnpm.io)
[![Node](https://img.shields.io/badge/Node-24-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![License](https://img.shields.io/badge/license-MIT-black?style=flat-square)](./LICENSE)

[![Netlify Status](https://api.netlify.com/api/v1/badges/8d0f4e97-4d9a-4b04-b093-fc791d6cb2ea/deploy-status)](https://app.netlify.com/projects/vite-tailwind-fsd-template/deploys)

[Features](#-whats-inside) · [Quick start](#-quick-start) · [Structure](#-project-structure) · [Scripts](#-scripts) · [Configuration](#-configuration) · [Checklist](#-before-you-publish)

</div>

---

## ✨ What's inside

<table>
<tr>
<td width="50%">

**⚡ Vue 3.5 + Vapor**

Composition API with `<script setup>`. Vapor mode is enabled in `@vitejs/plugin-vue`; Options API and reactive props destructure are turned off.

**🚀 Vite 8 (Rolldown)**

Dev server on `:5555`, preview on `:4444`, `@` alias to `src`, and manual chunk groups for `vue`, `vueuse` and `pinia`.

**🎨 Tailwind CSS v4**

Official `@tailwindcss/vite` plugin — CSS-first config, no `tailwind.config.js` or `postcss.config.js`. Entry stylesheet: `src/app/assets/style.css`.

**🧱 Feature-Sliced Design**

Layered structure (`app → pages → widgets → features → entities → shared`) with import boundaries enforced by the FSD ESLint plugin.

**🪄 Auto-imports**

`unplugin-auto-import` for Vue, Vue Router, Pinia, VueUse, Vitest and vue-i18n presets. Types are generated into `imports.d.ts`.

</td>
<td width="50%">

**🛡 TypeScript**

`vue-tsc` for SFC type checking, `@/*` path alias, `allowImportingTsExtensions`, `noEmit`.

**🧪 Vitest**

`happy-dom` environment plus `@vue/test-utils`. The test config merges `vite.config.ts`, so plugins and aliases are reused.

**📱 PWA**

`vite-plugin-pwa` with `autoUpdate`, deferred registration and a manifest with icons and screenshots.

**🖼 Assets pipeline**

`vite-imagetools` converts image imports to WebP by default, `vite-svg-loader` turns SVGs into components, `vite-plugin-webfont-dl` self-hosts Montserrat, `vite-plugin-compression` emits `.gz`.

**🔍 DX & quality gates**

`@antfu/eslint-config` (formatters, Tailwind, FSD), `vite-plugin-vue-devtools`, terminal QR code for LAN, Sonda bundle report, `@julr/vite-plugin-validate-env`.

</td>
</tr>
</table>

---

## 📦 Requirements

- **Node.js 24+**
- **pnpm 12+**

Both are enforced through `devEngines` in `package.json`: installing with an older runtime or package manager fails immediately.

---

## 🚀 Quick start

```bash
pnpm install
pnpm dev        # http://localhost:5555
pnpm build      # production build + Sonda report
pnpm preview    # http://localhost:4444
pnpm check      # ESLint + vue-tsc + Vitest
```

> Dev and preview servers bind to all interfaces (`host: true`), so the app is reachable from a phone via the Network URL. The terminal QR code is printed only for `192.168.*` addresses.

---

## 📁 Project structure

```
.
├── public/
│   └── pwa/                 # icons + screenshots for the web manifest
├── src/
│   ├── app/                 # app layer: initialization & global setup
│   │   ├── assets/          # style.css — Tailwind entry
│   │   ├── lib/             # app-level plugins (router, stores)
│   │   ├── ui/              # App.vue
│   │   └── entrypoint.ts    # creates and mounts the Vue app
│   ├── pages/               # page compositions
│   ├── widgets/             # composite UI blocks
│   ├── features/            # user scenarios
│   ├── entities/            # business entities
│   └── shared/              # ui-kit, lib, api, config — reusable code
├── eslint.config.ts
├── index.html
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
└── package.json
```

### FSD layer rules

| Layer      | May import                                           |
| ---------- | ---------------------------------------------------- |
| `app`      | `pages`, `widgets`, `features`, `entities`, `shared` |
| `pages`    | `widgets`, `features`, `entities`, `shared`          |
| `widgets`  | `features`, `entities`, `shared`                     |
| `features` | `entities`, `shared`                                 |
| `entities` | `shared`                                             |
| `shared`   | — (no internal layers)                               |

Cross-imports between slices on the same layer are **not allowed**. Each slice exposes a public API via `index.ts`; deep imports and wrong-direction imports are reported by `@conarti/eslint-plugin-feature-sliced`.

---

## 🧰 Scripts

| Command               | What it does                                                  |
| --------------------- | ------------------------------------------------------------- |
| `pnpm dev`            | Start Vite dev server on `:5555` with `host: true`            |
| `pnpm build`          | Production build with code splitting and Sonda report         |
| `pnpm preview`        | Preview the production build on `:4444`                       |
| `pnpm eslint:check`   | Run ESLint over the project                                   |
| `pnpm eslint:fix`     | Auto-fix ESLint issues                                        |
| `pnpm eslint:inspect` | Open the ESLint config inspector (`@eslint/config-inspector`) |
| `pnpm tsc:check`      | Type-check Vue + TS with `vue-tsc`                            |
| `pnpm test:check`     | Run Vitest (single run in CI)                                 |
| `pnpm test:watch`     | Run Vitest in watch mode                                      |
| `pnpm check`          | Run all `*:check` scripts in parallel (`npm-run-all2`)        |

---

## 🔧 Configuration

<details>
<summary><b>Vite, ports & code splitting</b></summary>

Vite 8 is Rolldown-based, so chunking is configured via `rolldownOptions`:

```ts
// vite.config.ts (excerpt)
export default defineConfig({
  server: { port: 5555, host: true },
  preview: { port: 4444, host: true },
  resolve: {
    alias: { '@': './src' }
  },
  build: {
    sourcemap: true, // required by Sonda
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'vue', test: /\/(vue)|(@vue\/).*/ },
            { name: 'vueuse', test: /\/@vueuse.*/ },
            { name: 'pinia', test: /\/pinia.*/ },
          ],
        },
      },
    },
  },
})
```

Vue plugin flags:

```ts
vue({
  features: {
    propsDestructure: false,
    vapor: true,
    optionsAPI: false,
  },
})
```

- **Vapor mode** is on; **Options API** is excluded from the bundle.
- **Source maps** are enabled for Sonda. If you don't want them in production, disable `build.sourcemap` and `sources` in Sonda.

</details>

<details>
<summary><b>Tailwind CSS v4</b></summary>

Tailwind v4 is wired through `@tailwindcss/vite`. There is no `tailwind.config.js` and no `postcss.config.js`.

```css
/* src/app/assets/style.css */
@import 'tailwindcss';

/* optional: enable class-based dark mode */
@custom-variant dark (&:where(.dark, .dark *));
```

- The ESLint Tailwind plugin uses this file as `cssConfigPath` (`./src/app/assets/style.css`). If you move the file, update `eslint.config.ts`.
- **SCSS note:** Tailwind v4's Vite plugin doesn't parse `@import "tailwindcss"` inside `.scss`. Keep Tailwind in a `.css` file and `@use "./tailwind.css";` from your SCSS.

</details>

<details>
<summary><b>PWA</b></summary>

Configured with `vite-plugin-pwa`:

```ts
pwa({
  registerType: 'autoUpdate',
  injectRegister: 'script-defer',
  manifest: {
    id: 'vite-tailwind-fsd-template',
    name: 'vite-tailwind-fsd-template',
    short_name: 'vite-tailwind-fsd-template',
    description: 'Vite + Tailwind + FSD template',
    start_url: '/',
    display: 'standalone',
    theme_color: '#42b883',
    background_color: '#ffffff',
    icons: [
      {
        src: '/pwa/512.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/pwa/512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/pwa/512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable'
      },
    ],
    screenshots: [
      {
        src: '/pwa/screen-1.png',
        sizes: '1280x720',
        type: 'image/png',
        form_factor: 'wide',
        label: 'Desktop home screen',
      },
      {
        src: '/pwa/screen-1.png',
        sizes: '720x1280',
        type: 'image/png',
        form_factor: 'narrow',
        label: 'Mobile home screen',
      },
    ],
  },
})
```

- Icons and screenshots live in `public/pwa`.
- For installability Chrome needs at least one icon **≥ 144×144 px** with an explicit `sizes` and `purpose: "any"`.
- The service worker is generated on build. To test installability, run `pnpm build && pnpm preview` and open **DevTools → Application → Manifest**.
- PWA requires a secure context (`localhost` or HTTPS). A LAN `http://192.168.*` URL is fine for layout checks on a phone, but not for service worker / install testing.

</details>

<details>
<summary><b>Images & SVG</b></summary>

**Images** — `vite-imagetools` with default directives:

```ts
imagetools({
  defaultDirectives: () => new URLSearchParams({
    format: 'webp',
    lossless: 'true',
    quality: '80',
  }),
})
```

Every image import is transformed to WebP by default; you can override per import:

```ts
import hero from '@/shared/assets/hero.jpg' // WebP (defaults)
import heroAvif from '@/shared/assets/hero.jpg?format=avif' // AVIF
import heroSmall from '@/shared/assets/hero.jpg?w=480' // WebP, 480px wide
```

> `lossless: true` ignores `quality`. For photos, set `lossless: false` to get much smaller lossy WebP at quality 80.

**SVG** — `vite-svg-loader` with `defaultImport: 'component'`:

```ts
import Logo from '@/shared/assets/logo.svg'
// <Logo />
```

Need a URL instead? Import with `?url`: `import logoUrl from '@/shared/assets/logo.svg?url'`.

</details>

<details>
<summary><b>Web fonts & compression</b></summary>

**Google Fonts → self-hosted.** `vite-plugin-webfont-dl` downloads the CSS and font files, rewrites them to local assets, and inlines the `@font-face` rules — no runtime requests to Google.

```ts
webfontDownload(
  ['https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&display=swap'],
  {
    subsetsAllowed: ['latin', 'cyrillic']
  },
)
```

**Compression.** `vite-plugin-compression` emits precompressed `.gz` assets alongside the originals:

```ts
compression({ algorithm: 'gzip' })
```

Serve them with your web server (e.g. `gzip_static on;` in Nginx). To also emit Brotli, add a second plugin instance with `algorithm: 'brotliCompress'`.

</details>

<details>
<summary><b>Auto-imports</b></summary>

`unplugin-auto-import` injects imports for:

`vue` · `vue-router` · `pinia` · `@vueuse/core` · `vitest` · `vue-i18n`

```ts
autoImport({
  imports: [
    'vue',
    'vue-router',
    'vue-i18n',
    'vitest',
    'pinia',
    '@vueuse/core'
  ],
  dts: 'imports.d.ts',
})
```

- Type declarations are generated into `imports.d.ts` at the project root.
- The `vue-i18n` preset is already enabled — install `vue-i18n` when you need it and its APIs will work without manual imports.
- No more `import { ref } from 'vue'` in every file.

</details>

<details>
<summary><b>Environment variables</b></summary>

`@julr/vite-plugin-validate-env` validates `import.meta.env` at dev-server start and build time. The template ships with the `standard` validator and an empty schema — extend it, or switch to Zod (already installed):

```ts
// vite.config.ts
import { ValidateEnv } from '@julr/vite-plugin-validate-env'
import { z } from 'zod'

ValidateEnv({
  validator: 'zod',
  schema: {
    VITE_API_URL: z.string().url(),
    VITE_FEATURE_FLAG: z.enum(['on', 'off']).optional(),
  },
})
```

Use `.env` / `.env.local` for values. Only variables prefixed with `VITE_` are exposed to the client.

</details>

<details>
<summary><b>ESLint</b></summary>

`eslint.config.ts` is built from `@antfu/eslint-config` with:

- **formatters** enabled (Prettier-like formatting through ESLint);
- **eslint-plugin-tailwindcss** — recommended rules against `./src/app/assets/style.css`;
- **@conarti/eslint-plugin-feature-sliced** — FSD boundaries (layer import direction, public API, path checks);

```bash
pnpm eslint:check
pnpm eslint:fix
pnpm eslint:inspect   # opens the config inspector in the browser
```

</details>

<details>
<summary><b>TypeScript</b></summary>

`tsconfig.json` highlights:

- `"module": "ESNext"`;
- path alias `@/*` → `./src/*` (mirrored in `vite.config.ts` under `resolve.alias`);
- `"types": ["vite/client"]`;
- `"allowImportingTsExtensions": true` (requires `noEmit`, which is set);
- `"skipLibCheck": true`;
- includes `**/*.ts` and `**/*.vue`.

Run `pnpm tsc:check` (`vue-tsc`) to type-check.

</details>

<details>
<summary><b>Vitest</b></summary>

`vitest.config.ts` merges the Vite config so tests inherit plugins, aliases and define constants:

```ts
import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.ts'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'happy-dom',
    },
  }),
)
```

`@vue/test-utils` is installed. Example test:

```ts
import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import App from '@/app/ui/App.vue'

it('mounts the app', () => {
  expect(mount(App).exists()).toBe(true)
})
```

</details>

<details>
<summary><b>Bundle analysis (Sonda)</b></summary>

```ts
sonda({
  format: ['json', 'html'],
  gzip: true,
  sources: true,
  open: 'html',
})
```

- Runs on `pnpm build`: generates HTML + JSON reports and opens the HTML report.
- Requires `build.sourcemap: true` (already enabled).
- In CI, set `open: false` (or `open: process.env.CI ? false : 'html'`) to avoid opening a browser.
- **Vite limitation:** Sonda's Vite integration does not include CSS in the report, because Vite doesn't emit CSS source maps by default. Use browser DevTools or a CSS-aware analyzer if you need CSS breakdown.

</details>

<details>
<summary><b>Dev helpers</b></summary>

- **Vue DevTools** — `vite-plugin-vue-devtools` with `launchEditor: 'webstorm'`. Change to `'vscode'`, `'idea'`, etc. if you use another IDE.
- **QR code** — `vite-plugin-qrcode` prints a QR code in the terminal only for `192.168.*` URLs. Combined with `host: true`, this lets you open the dev site on a phone in one scan.
- **HMR** — standard Vite HMR for Vue SFCs and styles.

</details>

---

## ✅ Before you publish

- [ ] Rename the package: `name` in `package.json`, `<title>` in `index.html`, and `id` / `name` / `short_name` in the PWA manifest.
- [ ] Replace `/pwa/512.png` (currently reused for both 192 and 512 sizes) with real icons; add dedicated 192×192 and 512×512 files if you prefer.
- [ ] Provide screenshots at `/pwa/screen-1.png` for both `wide` and `narrow`; make sure both `screenshots[].src` values start with `/pwa/`.
- [ ] Set your own `theme_color` and `background_color` in the manifest.
- [ ] Replace or remove the Montserrat Google Fonts URL in `webfontDownload`.
- [ ] Set `launchEditor` in `vueDevTools` to your IDE.
- [ ] Change dev / preview ports (`5555` / `4444`) if they are busy.
- [ ] Fill the `ValidateEnv` schema (or switch to `zod`) with your `VITE_*` variables.
- [ ] Replace the placeholder `src/app/ui/App.vue` and add your own slices under `src/`.
- [ ] Add a `LICENSE` file if you publish the template.

---

## 💡 Notes & tips

- **`imports.d.ts`** is generated by `unplugin-auto-import`. Commit it or add it to `.gitignore` — your choice.
- **PWA in dev:** the service worker is emitted on build. Verify installability with `pnpm build && pnpm preview` → DevTools → Application → Manifest. The LAN QR is for UI checks on a phone; PWA install and service workers need `localhost` or HTTPS.
- **Source maps** are on because Sonda needs them. Turn `build.sourcemap` off if you don't want `.map` files in production.
- **Tailwind v4 + SCSS:** keep `@import "tailwindcss"` in a `.css` file and `@use` it from SCSS. The Vite plugin won't parse it inside `.scss`.
- **Sonda and CSS:** Sonda's Vite reports omit CSS due to missing CSS source maps in Vite. This is a documented limitation, not a config error.
- **`lossless: true`** in imagetools is great for UI graphics but heavy for photos — flip it to `false` and keep `quality: 80` for photographs.
- **`pnpm check`** runs ESLint, `vue-tsc` and Vitest in parallel via `npm-run-all2` (`run-p *:check`). Use it as a pre-push or CI gate.

---

## 🤝 Contributing

Issues and pull requests are welcome. Please keep the FSD layer boundaries intact and run `pnpm check` before opening a PR.

---

## 📄 License

[MIT](./LICENSE) © Your Name

---

<div align="center">
  <sub>Built with Vue 3.5, Vite 8, Tailwind CSS v4 and Feature-Sliced Design.</sub>
</div>
