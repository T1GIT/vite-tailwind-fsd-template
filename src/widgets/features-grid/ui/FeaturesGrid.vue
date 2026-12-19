<script setup lang="ts">
import type { Feature } from '@/entities/feature'
import { FeatureCard } from '@/entities/feature'

const features: Feature[] = [
  {
    title: 'Vue 3 · Vapor',
    description: 'Composition API with Vapor mode — modern, fast and reactive.',
    icon: 'M2 5h4l6 8 6-8h4L12 19 2 5z',
    accent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
  {
    title: 'Vite 8',
    description: 'Fast dev server and optimized production builds.',
    icon: 'M13 2L4 14h6l-1 8 9-12h-6l1-8z',
    accent: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  },
  {
    title: 'Tailwind CSS v4',
    description: 'Utility-first styling through the official Vite plugin.',
    icon: 'M3 12c1.5-3 3-3 4.5 0s3 3 4.5 0 3-3 4.5 0 3 3 4.5 0',
    accent: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
  },
  {
    title: 'Feature-Sliced Design',
    description: 'Scalable layered architecture with enforced import boundaries.',
    icon: 'M12 3L3 8l9 5 9-5-9-5z M3 13l9 5 9-5',
    accent: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  },
  {
    title: 'TypeScript',
    description: 'Strict type checking for SFCs and modules out of the box.',
    icon: 'M8 8L4 12l4 4 M16 8l4 4-4 4 M14 6l-4 12',
    accent: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  },
  {
    title: 'Auto-imports',
    description: 'Vue, Router, Pinia and VueUse APIs available without import lines.',
    icon: 'M12 2l2.4 6.9H21l-5.6 4.1 2.2 6.9L12 15.8 6.4 19.9l2.2-6.9L3 8.9h6.6L12 2z',
    accent: 'bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400',
  },
  {
    title: 'PWA ready',
    description: 'Installable app with service worker and manifest, ready to ship.',
    icon: 'M8 2h8a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2z M11 18h2',
    accent: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
  },
  {
    title: 'Assets & quality',
    description: 'Image conversion, self-hosted fonts, ESLint, Vitest and bundle insights.',
    icon: 'M12 3l8 4v5c0 4.7-3.3 7.7-8 9-4.7-1.3-8-4.3-8-9V7l8-4z M9 12l2 2 4-4',
    accent: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  },
]
</script>

<template>
  <section id="features" class="mx-auto max-w-6xl scroll-mt-24 px-6 py-16 sm:py-20">
    <div class="mb-10 text-center">
      <h2 class="text-2xl font-bold tracking-tight sm:text-3xl">
        Everything you need, already wired
      </h2>
      <p class="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
        A curated set of tools and conventions so you can start building the product, not the setup.
      </p>
    </div>

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <FeatureCard v-for="feature in features" :key="feature.title" :feature="feature" />
    </div>
  </section>
</template>
