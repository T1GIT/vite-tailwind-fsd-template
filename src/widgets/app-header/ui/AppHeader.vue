<script setup lang="ts">
import { ToggleThemeSwitch } from '@/features/toggle-theme'
import { scrollTo } from '@/shared/lib'

const DOCUMENTATION_URL = import.meta.env.VITE_DOCUMENTATION_URL
const REPOSITORY_URL = import.meta.env.VITE_REPOSITORY_URL
const PROJECT_NAME = import.meta.env.VITE_PROJECT_NAME

const nav = [
  { label: 'Features', target: 'features' },
  { label: 'Quick start', target: 'quick-start' },
]
</script>

<template>
  <header class="mx-auto flex max-w-6xl items-center justify-between gap-4 p-6">
    <a :href="REPOSITORY_URL" target="_blank" rel="noopener" class="flex min-w-0 items-center gap-2.5">
      <div class="grid size-8 shrink-0 place-items-center rounded-lg bg-linear-to-br from-emerald-400 to-emerald-600 text-sm font-bold text-white shadow-sm">
        V
      </div>
      <span class="truncate text-sm font-semibold tracking-tight sm:text-base">{{ PROJECT_NAME }}</span>
    </a>

    <div class="flex items-center gap-2 sm:gap-4">
      <nav class="hidden items-center gap-6 text-sm text-slate-600 sm:flex dark:text-slate-400">
        <a
          v-for="item in nav"
          :key="item.target"
          :href="`#${item.target}`"
          class="transition hover:text-slate-900 dark:hover:text-slate-100"
          @click.prevent="scrollTo(item.target)"
        >
          {{ item.label }}
        </a>
        <a :href="DOCUMENTATION_URL" target="_blank" rel="noopener" class="transition hover:text-slate-900 dark:hover:text-slate-100">
          Docs
        </a>
        <a :href="REPOSITORY_URL" target="_blank" rel="noopener" class="transition hover:text-slate-900 dark:hover:text-slate-100">
          GitHub
        </a>
      </nav>
      <ToggleThemeSwitch />
    </div>
  </header>
</template>
