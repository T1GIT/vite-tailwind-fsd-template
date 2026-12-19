<script setup lang="ts">
import { scrollTo } from '@/shared/lib'

const REPOSITORY_URL = import.meta.env.VITE_REPOSITORY_URL

const stack = [
  'Vue 3',
  'Vite',
  'Tailwind v4',
  'FSD',
  'TypeScript',
  'Vitest',
  'PWA',
  'ESLint',
]
</script>

<template>
  <section class="mx-auto max-w-4xl px-6 pt-12 pb-16 text-center sm:pt-20 sm:pb-24">
    <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-600 backdrop-blur dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
      <span class="relative flex size-1.5">
        <span class="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span class="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
      </span>
      Production-ready · ready to ship
    </div>

    <h1 class="text-4xl font-bold tracking-tight text-balance sm:text-6xl">
      Vue 3 template
      <span class="bg-linear-to-r from-emerald-500 via-teal-500 to-sky-500 bg-clip-text text-transparent">
        built for scale
      </span>
    </h1>

    <p class="mx-auto mt-6 max-w-2xl text-base text-balance text-slate-600 sm:text-lg dark:text-slate-400">
      Vite · Tailwind CSS v4 · Feature-Sliced Design · TypeScript · PWA —
      everything wired, linted and ready to ship.
    </p>

    <div class="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
      <a
        href="#quick-start"
        class="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800 sm:w-auto dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
        @click.prevent="scrollTo('quick-start')"
      >
        Get started
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4">
          <path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </a>
      <a
        :href="REPOSITORY_URL"
        target="_blank"
        rel="noopener"
        class="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white/70 px-5 py-2.5 text-sm font-medium text-slate-700 backdrop-blur transition hover:border-slate-300 hover:bg-white sm:w-auto dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-900"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" class="size-4">
          <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1.01.07 1.54 1.04 1.54 1.04.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.33.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .26.18.58.69.48A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z" />
        </svg>
        View on GitHub
      </a>
    </div>

    <div class="mt-10 flex flex-wrap items-center justify-center gap-2">
      <span
        v-for="item in stack"
        :key="item"
        class="rounded-full border border-slate-200 bg-white/60 px-3 py-1 text-xs font-medium text-slate-600 backdrop-blur dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400"
      >
        {{ item }}
      </span>
    </div>
  </section>
</template>
