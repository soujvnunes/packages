import { createBaseConfig } from '@soujvnunes/eslint-config'

export default createBaseConfig({
  ignores: ['**/*.md', '**/*.d.ts', '.changeset/**', '**/storybook-static/**'],
  tailwindCwd: 'ui',
  tailwindEntryPoint: '.storybook/theme.css',
  design: {},
  classMergeName: 'cn',
  ignoreClasses: ['^sb-unstyled$', '^foundations-swatch$'],
  extend: [
    {
      files: [
        'eslint-config/createClassifier.ts',
        'eslint-config/noComments.ts',
        'eslint-config/index.ts',
        'ui/paletteStates.ts',
      ],
      rules: { 'max-lines': 'off' },
    },
    {
      files: [
        'ui/*.config.ts',
        'ui/*.stories.tsx',
        'ui/.storybook/*.ts',
        'ui/.storybook/foundations/*.stories.tsx',
      ],
      rules: { 'import-x/no-default-export': 'off' },
    },
    { files: ['ui/.storybook/main.ts'], rules: { 'import-x/no-cycle': 'off' } },
  ],
})
