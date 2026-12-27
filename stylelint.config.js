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
    rules: { 'soujvnunes/no-stylesheet-look': [true, { ignoreUtilities: ['structure-type'] }] },
  },
  { refuseLooks: true },
)
