<script setup lang="ts">
import { CopyCommandButton } from '@/features/copy-command'
import type { Command } from '@/entities/command'

const commands: Command[] = [
  { text: 'pnpm install', label: 'install dependencies' },
  { text: 'pnpm dev', label: 'start dev server' },
  { text: 'pnpm check', label: 'lint, types, tests' },
  { text: 'pnpm build', label: 'production build' },
]

const bullets = [
  'Zero config — start in seconds',
  'Checks, types and tests in one command',
  'LAN preview with QR code',
]
</script>

<template>
  <section id="quick-start" class="mx-auto max-w-4xl scroll-mt-24 px-6 pb-20">
    <div class="grid gap-8 lg:grid-cols-2 lg:items-center">
      <div>
        <h2 class="text-2xl font-bold tracking-tight sm:text-3xl">
          Start in seconds
        </h2>
        <p class="mt-3 text-slate-600 dark:text-slate-400">
          Clone the repository, install dependencies and run the dev server. No configuration
          required — the template is ready to go.
        </p>
        <ul class="mt-6 space-y-3 text-sm">
          <li v-for="item in bullets" :key="item" class="flex items-start gap-3">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mt-0.5 size-4 shrink-0 text-emerald-500">
              <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span class="text-slate-700 dark:text-slate-300">{{ item }}</span>
          </li>
        </ul>
      </div>

      <div class="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-2xl shadow-slate-900/20">
        <div class="flex items-center gap-1.5 border-b border-slate-800 px-4 py-3">
          <span class="size-3 rounded-full bg-red-500/80" />
          <span class="size-3 rounded-full bg-yellow-500/80" />
          <span class="size-3 rounded-full bg-green-500/80" />
          <span class="ml-2 text-xs text-slate-500">terminal — click to copy</span>
        </div>
        <div class="space-y-1 p-3 font-mono text-sm">
          <CopyCommandButton
            v-for="command in commands"
            :key="command.label"
            :command="command"
          />
        </div>
      </div>
    </div>
  </section>
</template>
