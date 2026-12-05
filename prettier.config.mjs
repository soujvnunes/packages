import { createConfig } from '@soujvnunes/prettier-config'

const { tailwindStylesheet, tailwindFunctions, ...config } = createConfig()

export default {
  ...config,
  plugins: [],
  overrides: [{ files: '.github/workflows/ci.yml', options: { singleQuote: false } }],
}
