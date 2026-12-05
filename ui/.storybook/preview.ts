import { createElement, useSyncExternalStore } from 'react'
import { DocsContainer } from '@storybook/addon-docs/blocks'
import type { Preview } from '@storybook/react-vite'
import { themes } from 'storybook/theming'
import './theme.css'
import.meta.glob('../styles/**/*.css', { eager: true })
Object.assign(document.body.style, {
  backgroundColor: 'var(--color-background)',
  color: 'var(--color-neutral)',
})
const LIGHT_SCHEME = window.matchMedia('(prefers-color-scheme: light)')
const subscribe = (onChange: () => void) => {
  LIGHT_SCHEME.addEventListener('change', onChange)
  return () => LIGHT_SCHEME.removeEventListener('change', onChange)
}
const prefersLight = () => LIGHT_SCHEME.matches
const SchemeDocsContainer = (props: React.ComponentProps<typeof DocsContainer>) => {
  const light = useSyncExternalStore(subscribe, prefersLight)
  return createElement(DocsContainer, { ...props, theme: light ? themes.light : themes.dark })
}
const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    docs: { container: SchemeDocsContainer },
  },
}
export default preview
