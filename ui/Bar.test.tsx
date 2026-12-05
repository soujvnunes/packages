import { createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Bar } from './Bar'
import { Button } from './Button'
afterEach(cleanup)
describe('Bar', () => {
  it('renders its children in a div root that carries the bar slot', () => {
    const { container } = render(
      <Bar>
        <Button>Back</Button>
      </Bar>,
    )
    const root = container.firstElementChild
    expect(root?.tagName).toBe('DIV')
    expect(root?.getAttribute('data-slot')).toBe('bar')
    expect(root?.contains(screen.getByRole('button', { name: 'Back' }))).toBe(true)
  })
  it('is 64 high at least, draws no radius and paints from its own variables, which the theme maps', () => {
    const { container } = render(<Bar />)
    const classes = [...(container.firstElementChild?.classList ?? [])]
    expect(classes).toEqual(
      expect.arrayContaining([
        'min-h-64',
        'items-center',
        'text-(--bar-text-color)',
        'bg-(--bar-background-color)',
        'border-(--bar-border-color)',
      ]),
    )
    expect(classes.filter((name) => name.startsWith('rounded'))).toEqual([])
  })
  it('publishes no radius and no height to the controls it holds, so each keeps the default of its own height', () => {
    const { container } = render(<Bar />)
    expect(container.firstElementChild?.classList.contains('bar-parent')).toBe(true)
  })
  it('wraps its items onto another row when they do not fit, so a start item, a title and an end item never overflow it', () => {
    const { container } = render(<Bar />)
    expect(container.firstElementChild?.classList.contains('flex-wrap')).toBe(true)
  })
  it('lets a product class win over its own through cn, and passes the remaining div props through', () => {
    const { container } = render(<Bar className="px-16" title="Lot 12" />)
    const root = container.firstElementChild
    expect(root?.classList.contains('px-16')).toBe(true)
    expect(root?.classList.contains('px-32')).toBe(false)
    expect(root?.getAttribute('title')).toBe('Lot 12')
  })
  it('hands its ref to the div root as a plain prop', () => {
    const ref = createRef<HTMLDivElement>()
    const { container } = render(<Bar ref={ref} />)
    expect(ref.current).toBe(container.firstElementChild)
  })
  it('renders a header with asChild, which keeps its banner role and takes the bar slot and classes', () => {
    render(
      <Bar asChild>
        <header>
          <h1>Lot 12</h1>
        </header>
      </Bar>,
    )
    const header = screen.getByRole('banner')
    expect(header.getAttribute('data-slot')).toBe('bar')
    expect(header.classList.contains('bar-parent')).toBe(true)
  })
  it('lets the class of its asChild element win over its own through cn, so a product padding is never lost to stylesheet order', () => {
    render(
      <Bar asChild>
        <header className="px-16" />
      </Bar>,
    )
    const header = screen.getByRole('banner')
    expect(header.classList.contains('px-16')).toBe(true)
    expect(header.classList.contains('px-32')).toBe(false)
  })
  it('renders a toolbar with asChild, whose role and name stay its own', () => {
    render(
      <Bar asChild>
        <div role="toolbar" aria-label="Lot actions" />
      </Bar>,
    )
    expect(screen.getByRole('toolbar', { name: 'Lot actions' }).getAttribute('data-slot')).toBe('bar')
  })
})
