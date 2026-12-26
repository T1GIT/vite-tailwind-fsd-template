<div align="center">

# ⚡ Vite + Vue 3 + TypeScript + Tailwind CSS + FSD

**Production-ready Vue 3 template — opinionated, linted, tested, installable**

<br />

<p align="center">
  <a href="https://vuejs.org" target="_blank" rel="noopener"><img src="https://cdn.simpleicons.org/vuedotjs/42b883" alt="Vue 3" height="60" /></a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://vite.dev" target="_blank" rel="noopener"><img src="https://cdn.simpleicons.org/vite/646CFF" alt="Vite" height="60" /></a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://tailwindcss.com" target="_blank" rel="noopener"><img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" alt="Tailwind CSS" height="60" /></a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://fsd.how" target="_blank" rel="noopener"><img src="https://fsd.how/_astro/logo-square.BjrpqCvQ.png" alt="Feature-Sliced Design" height="60" /></a>
</p>

<br />

[Features](#-whats-inside) · [Quick start](#-quick-start) · [Structure](#-project-structure) · [Scripts](#-scripts)

</div>

---

## ✨ What's inside

- **⚡ Vue 3.5** — `<script setup>`, Vapor mode
- **🚀 Vite 8** — Rolldown bundler, optimized chunks
- **🎨 Tailwind CSS v4** — CSS-first, zero config
- **🧱 Feature-Sliced Design** — layers with linted boundaries
- **🛡 TypeScript** — strict, `vue-tsc`, path aliases
- **🪄 Auto-imports** — Vue, Router, Pinia, VueUse, vue-i18n
- **📱 PWA** — installable, auto-update, maskable icon
- **🖼 Assets** — WebP, SVG components, self-hosted fonts
- **🧪 Vitest** — happy-dom, coverage
- **🔍 DX** — ESLint, Vue DevTools, bundle reports

---

## 🚀 Quick start

```bash
pnpm install
pnpm dev
```

Requires **Node.js 24+** and **pnpm 12+**.

---

## 📁 Project structure

```
public/pwa/      # icons + screenshots for the web manifest
src/
├── app/         # initialization, global styles, root component
├── pages/       # page compositions
├── widgets/     # composite UI blocks
├── features/    # user scenarios
├── entities/    # business entities
└── shared/      # ui-kit, lib, api, config
```

---

## 🧰 Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | 🟢 Start dev server |
| `pnpm build` | 📦 Production build |
| `pnpm preview` | 👀 Preview build locally |
| `pnpm eslint:check` | 🔍 Lint |
| `pnpm eslint:fix` | 🔧 Auto-fix lint |
| `pnpm eslint:inspect` | 🎛 ESLint config inspector |
| `pnpm tsc:check` | 🛡 Type-check |
| `pnpm test:check` | 🧪 Unit tests |
| `pnpm test:watch` | 👁 Unit tests in watch mode |
| `pnpm check` | ✅ Lint + types + tests in parallel |

---

## ✅ Before you publish

- [ ] 📝 Rename project in `package.json`, `index.html`, PWA manifest
- [ ] 🔑 Fill `.env` with your values
- [ ] 🖼 Replace icons and screenshots in `public/pwa/`
- [ ] 🎨 Replace the intro page in `src/app/ui/App.vue`
- [ ] 📄 Add a `LICENSE` file

---

<div align="center">

**⭐ If this template helped you, consider giving it a star!**

<sub>Built with Vue 3.5 · Vite 8 · Tailwind CSS v4 · Feature-Sliced Design</sub>

</div>
