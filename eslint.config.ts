import type { TypedFlatConfigItem } from '@antfu/eslint-config'
import antfu from '@antfu/eslint-config'
import fsd from '@conarti/eslint-plugin-feature-sliced'
import tailwindcss from 'eslint-plugin-tailwindcss'

export default antfu(
  {
    formatters: true,
  },
  {
    ...tailwindcss.configs.recommended as TypedFlatConfigItem,
    name: 'tailwindcss/setup',
  },
  {
    name: 'tailwindcss/rules',
    settings: {
      tailwindcss: {
        cssConfigPath: './src/app/assets/style.css',
      },
    },
  },
  {
    ...fsd(),
    name: 'fsd/setup',
  },
  {
    name: 'fsd/rules',
    rules: {
      'perfectionist/sort-imports': 'off',
    },
  },
)
