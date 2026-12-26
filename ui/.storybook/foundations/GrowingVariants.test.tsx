import { cleanup, render, screen, within } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { GrowingVariants } from './GrowingVariants'
const THEME = readFileSync(join(import.meta.dirname, '../../theme.css'), 'utf8')
const SWITCHED = THEME.slice(THEME.indexOf('@variant lg {'))
const sizeIn = (css: string, variant: string) => {
  const declaration = `--text-${variant}: `
  const start = css.indexOf(declaration)
  if (start < 0) throw new Error(`The theme sets no size for ${variant}.`)
  return css.slice(start + declaration.length, css.indexOf(';', start))
}
const drawnSizes = (variant: string) => {
  const figure = screen.getByText(variant).closest('figure')
  if (!figure) throw new Error(`The page draws no ${variant}.`)
  return within(figure)
    .getAllByText('Lot 12')
    .map((sample) => sample.style.fontSize)
}
beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn()
      disconnect = vi.fn()
    },
  )
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
describe('GrowingVariants', () => {
  it.each(['heading', 'headline', 'display'])(
    'draws %s at the two sizes the theme gives it, below the switch and from it',
    (variant) => {
      render(<GrowingVariants />)
      expect(drawnSizes(variant)).toEqual([sizeIn(THEME, variant), sizeIn(SWITCHED, variant)])
    },
  )
})
