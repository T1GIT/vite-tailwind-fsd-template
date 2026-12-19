import { createPinia } from 'pinia'
import type { Plugin } from 'vue'
import { router } from '../lib/router'

export const plugin: Plugin = {
  install(app) {
    app.use(createPinia())
    app.use(router)
  },
}
