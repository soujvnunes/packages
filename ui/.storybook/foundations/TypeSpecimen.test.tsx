import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TypeSpecimen } from './TypeSpecimen'
const observed = vi.hoisted(() => ({ callbacks: [] as (() => void)[], disconnect: vi.fn() }))
beforeEach(() => {
  observed.callbacks.length = 0
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: () => void) {
        observed.callbacks.push(callback)
      }
      observe = vi.fn()
      disconnect = observed.disconnect
    },
  )
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  observed.disconnect.mockClear()
})
describe('TypeSpecimen', () => {
  it('labels the sample with the size and line height it renders at, in whole pixels', () => {
    render(<TypeSpecimen style={{ fontSize: '20px', lineHeight: '24px' }}>Sample</TypeSpecimen>)
    expect(screen.getByText('20 over 24')).toBeTruthy()
  })
  it('reads the sample again when the window resizes, so the label follows the lg switch', () => {
    const { container } = render(
      <TypeSpecimen style={{ fontSize: '20px', lineHeight: '24px' }}>Sample</TypeSpecimen>,
    )
    const sample = container.querySelector('p')
    if (!sample) throw new Error('The sample is missing.')
    sample.style.fontSize = '28px'
    sample.style.lineHeight = '36px'
    act(() => observed.callbacks.forEach((callback) => callback()))
    expect(screen.getByText('28 over 36')).toBeTruthy()
  })
  it('stops observing the window once it unmounts', () => {
    const { unmount } = render(<TypeSpecimen>Sample</TypeSpecimen>)
    unmount()
    expect(observed.disconnect).toHaveBeenCalledOnce()
  })
})
