<script setup lang="ts">
const DOCUMENTATION_URL = import.meta.env.VITE_DOCUMENTATION_URL
const REPOSITORY_URL = import.meta.env.VITE_REPOSITORY_URL
const LICENSE_URL = import.meta.env.VITE_LICENSE_URL
</script>

<template>
  <footer class="border-t border-slate-200 dark:border-slate-800">
    <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row dark:text-slate-500">
      <p>Built with Vue 3, Vite, Tailwind CSS v4 and Feature-Sliced Design.</p>
      <nav class="flex gap-6">
        <a :href="DOCUMENTATION_URL" target="_blank" rel="noopener" class="transition hover:text-slate-900 dark:hover:text-slate-300">
          Documentation
        </a>
        <a :href="REPOSITORY_URL" target="_blank" rel="noopener" class="transition hover:text-slate-900 dark:hover:text-slate-300">
          GitHub
        </a>
        <a :href="LICENSE_URL" target="_blank" rel="noopener" class="transition hover:text-slate-900 dark:hover:text-slate-300">
          MIT License
        </a>
      </nav>
    </div>
  </footer>
</template>
