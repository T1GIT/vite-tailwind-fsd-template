<script setup lang="ts">
import { AppFooter } from '@/widgets/app-footer'
import { AppHeader } from '@/widgets/app-header'
import { FeaturesGrid } from '@/widgets/features-grid'
import { HeroSection } from '@/widgets/hero-section'
import { QuickStart } from '@/widgets/quick-start'
</script>

<template>
  <div class="min-h-screen bg-white text-slate-900 antialiased transition-colors dark:bg-slate-950 dark:text-slate-100">
    <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div class="animate-float absolute top-0 left-1/2 size-[600px] -translate-1/2 rounded-full bg-emerald-400/25 blur-3xl dark:bg-emerald-500/15" />
      <div class="animate-float-delayed absolute top-1/3 -right-25 size-[400px] rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/10" />
      <div class="animate-float absolute -bottom-25 -left-25 size-[400px] rounded-full bg-sky-400/20 blur-3xl dark:bg-sky-500/10" />
    </div>

    <AppHeader />
    <main>
      <HeroSection />
      <FeaturesGrid />
      <QuickStart />
    </main>
    <AppFooter />
  </div>
</template>
