<script setup lang="ts">
import { UiIcon } from '@/shared/ui'
import type { Feature } from '../types/feature.ts'

const props = defineProps<{
  feature: Feature
}>()

const { feature } = toRefs(props)
</script>

<template>
  <div class="group rounded-xl border border-slate-200 bg-white/60 p-5 backdrop-blur transition hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-slate-700 dark:hover:shadow-black/20">
    <div class="mb-4 grid size-10 place-items-center rounded-lg" :class="feature.accent">
      <UiIcon :path="feature.icon" class="size-5" />
    </div>
    <h3 class="text-base font-semibold tracking-tight">
      {{ feature.title }}
    </h3>
    <p class="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
      {{ feature.description }}
    </p>
  </div>
</template>
