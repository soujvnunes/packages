import { createConfig } from '@soujvnunes/stylelint-config'

export default createConfig(
  {
    ignoreFiles: [
      'ui/.storybook/**',
      'ui/styles/**',
      'eslint-config/**',
      '**/dist/**',
      '**/storybook-static/**',
    ],
  },
  { refuseLooks: true },
)
