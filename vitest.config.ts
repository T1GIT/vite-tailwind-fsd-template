import { defineConfig, mergeConfig } from 'vitest/config'
// @ts-expect-error: Extension imoprts not allowed, but vite requires it
import viteConfig from './vite.config.ts'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'happy-dom',
    },
  }),
)
