import { createElement, useSyncExternalStore } from 'react'
import { DocsContainer } from '@storybook/addon-docs/blocks'
import type { Preview } from '@storybook/react-vite'
import { themes } from 'storybook/theming'
import './theme.css'
document.body.classList.add(
  'bg-(--palette-main-darkest)',
  'text-(--palette-main-lightest)',
  'light:bg-(--palette-main-lightest)',
  'light:text-(--palette-main-darkest)',
)
const GROUND = { appContentBg: 'transparent' }
const DOCS_THEMES = { dark: { ...themes.dark, ...GROUND }, light: { ...themes.light, ...GROUND } }
const LIGHT_SCHEME = window.matchMedia('(prefers-color-scheme: light)')
const subscribe = (onChange: () => void) => {
  LIGHT_SCHEME.addEventListener('change', onChange)
  return () => LIGHT_SCHEME.removeEventListener('change', onChange)
}
const prefersLight = () => LIGHT_SCHEME.matches
const SchemeDocsContainer = (props: React.ComponentProps<typeof DocsContainer>) => {
  const light = useSyncExternalStore(subscribe, prefersLight)
  return createElement(DocsContainer, { ...props, theme: DOCS_THEMES[light ? 'light' : 'dark'] })
}
const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    docs: { container: SchemeDocsContainer },
    options: {
      storySort: {
        order: ['Components', 'Foundations', ['Theme', 'Palette', 'Typography', 'Structure', 'Icon']],
      },
    },
  },
}
export default preview
