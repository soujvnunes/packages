import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { VariantBar } from './VariantBar'
const drawn = () => {
  const bar = screen.getByRole('region', { name: 'main' })
  const panel = screen.getByText('elevated').parentElement
  if (!panel) throw new Error('The bar draws no elevated panel.')
  return { bar, panel }
}
const namesOn = (layer: HTMLElement) =>
  [...layer.children].filter(({ localName }) => localName === 'p').map(({ textContent }) => textContent)
afterEach(cleanup)
describe('VariantBar', () => {
  it('draws the elevated panel on the layered bar, and the same four elements on each', () => {
    render(<VariantBar color="main" />)
    const { bar, panel } = drawn()
    const elements = ['filled', 'tinted', 'outlined', 'flattened']
    expect(panel.parentElement).toBe(bar)
    expect(namesOn(bar)).toEqual(['main layered', ...elements])
    expect(namesOn(panel)).toEqual(['elevated', ...elements])
  })
  it('puts the tinted companion beside the tinted element of the panel alone, where the two are compared', () => {
    render(<VariantBar color="main" companion="accent" />)
    const { bar, panel } = drawn()
    expect(namesOn(bar)).not.toContain('accent tinted')
    expect(namesOn(panel).slice(2, 4)).toEqual(['tinted', 'accent tinted'])
  })
})
