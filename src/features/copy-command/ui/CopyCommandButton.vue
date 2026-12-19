<script setup lang="ts">
import type { Command } from '@/entities/command'

const props = defineProps<{
  command: Command
}>()

const { command } = toRefs(props)
const { copied, copy } = useClipboard()
</script>

<template>
  <button
    type="button"
    class="group flex w-full cursor-pointer items-center gap-2 rounded-md p-2 text-left transition hover:bg-white/5"
    :title="`Copy: ${command.text}`"
    @click="copy(command.text)"
  >
    <span class="text-emerald-400">$</span>
    <span class="text-slate-100">{{ command.text }}</span>
    <span class="hidden text-xs text-slate-500 sm:inline"># {{ command.label }}</span>
    <span class="ml-auto text-slate-500 transition group-hover:text-slate-300">
      <svg
        v-if="copied"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-4 text-emerald-400"
      >
        <path d="M5 13l4 4L19 7" />
      </svg>
      <svg
        v-else
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-4"
      >
        <rect x="9" y="9" width="11" height="11" rx="2" />
        <path d="M5 15V5a2 2 0 0 1 2-2h10" />
      </svg>
    </span>
  </button>
</template>
