import { createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Bar } from './Bar'
import { Button } from './Button'
afterEach(cleanup)
const classesOf = (element: Element | null | undefined) => [...(element?.classList ?? [])]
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
  it('is the large full-width Button, so its height, inline padding and gap come from button-size-lg', () => {
    const { container } = render(<Bar />)
    expect(classesOf(container.firstElementChild)).toEqual(
      expect.arrayContaining([
        'button-size-lg',
        'flex',
        'w-full',
        'min-h-(--button-height)',
        'px-(--button-px)',
        'gap-(--button-gap)',
        'items-center',
      ]),
    )
  })
  it('paints a bottom border, its fill and its text from its own variables, which the theme maps', () => {
    const { container } = render(<Bar />)
    const classes = classesOf(container.firstElementChild)
    expect(classes).toEqual(
      expect.arrayContaining([
        'border-0',
        'border-b',
        'border-(--bar-border-color)',
        'bg-(--bar-background-color)',
        'text-(--bar-text-color)',
      ]),
    )
    expect(classes).not.toContain('border')
    expect(classes).not.toContain('text-(--button-text-color)')
  })
  it('draws square corners, so the Button radius is replaced by rounded-none', () => {
    const { container } = render(<Bar />)
    expect(classesOf(container.firstElementChild).filter((name) => name.startsWith('rounded'))).toEqual(
      ['rounded-none'],
    )
  })
  it('lines its items up from the start and wraps them onto another row when they do not fit', () => {
    const { container } = render(<Bar />)
    const classes = classesOf(container.firstElementChild)
    expect(classes).toEqual(expect.arrayContaining(['justify-start', 'flex-wrap']))
    expect(classes).not.toContain('justify-center')
  })
  it('pads its rows 8 above and below, so a row that wraps keeps off the bottom border', () => {
    const { container } = render(<Bar />)
    expect(classesOf(container.firstElementChild)).toContain('py-8')
  })
  it('drops the uppercase and the tracking of the Button label, so its text reads as written', () => {
    const { container } = render(<Bar />)
    const classes = classesOf(container.firstElementChild)
    expect(classes).toEqual(expect.arrayContaining(['normal-case', 'tracking-normal']))
    expect(classes).not.toContain('uppercase')
  })
  it('takes no pointer events itself and gives them back to its direct children, so a Button in it takes a click', () => {
    const { container } = render(<Bar />)
    expect(classesOf(container.firstElementChild)).toEqual(
      expect.arrayContaining(['pointer-events-none', '*:pointer-events-auto']),
    )
  })
  it('leaves no Button prop and no tabindex on the DOM', () => {
    const { container } = render(<Bar />)
    const root = container.firstElementChild
    for (const name of ['asChild', 'aschild', 'size', 'kind', 'interactive', 'tabindex', 'type']) {
      expect(root?.hasAttribute(name)).toBe(false)
    }
    expect(root?.getAttributeNames().filter((name) => name.startsWith('aria-'))).toEqual([])
  })
  it('lets a product class win over its own through cn, and passes the remaining div props through', () => {
    const { container } = render(<Bar className="px-16" title="Lot 12" />)
    const root = container.firstElementChild
    expect(root?.classList.contains('px-16')).toBe(true)
    expect(root?.classList.contains('px-(--button-px)')).toBe(false)
    expect(root?.getAttribute('title')).toBe('Lot 12')
  })
  it('hands its ref to the div root as a plain prop', () => {
    const ref = createRef<HTMLDivElement>()
    const { container } = render(<Bar ref={ref} />)
    expect(ref.current).toBe(container.firstElementChild)
  })
  it('takes a toolbar role and its name on the root', () => {
    render(<Bar role="toolbar" aria-label="Lot actions" />)
    expect(screen.getByRole('toolbar', { name: 'Lot actions' }).getAttribute('data-slot')).toBe('bar')
  })
})
