import { createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SIDEBAR_STATES, Sidebar } from './Sidebar'
afterEach(cleanup)
const RAIL_CLASSES = [
  'group/sidebar',
  'flex',
  'flex-col',
  'overflow-hidden',
  'max-lg:hidden',
  'lg:w-304',
  'lg:shrink-0',
  'lg:data-[state=collapsed]:w-84',
]
const ELEVATED_PAINT = [
  'bg-(--palette-main-darker)',
  'text-(--palette-main-lightest)',
  'light:bg-(--palette-white)',
  'light:text-(--palette-main-darkest)',
]
describe('Sidebar', () => {
  it('renders an aside named as the complementary landmark, carrying the sidebar slot', () => {
    render(<Sidebar aria-label="Account" />)
    const rail = screen.getByRole('complementary', { name: 'Account' })
    expect(rail.tagName).toBe('ASIDE')
    expect(rail.getAttribute('data-slot')).toBe('sidebar')
  })
  it('lets a data-slot the caller passes win over its own', () => {
    render(<Sidebar aria-label="Account" data-slot="nav-rail" />)
    expect(screen.getByRole('complementary').getAttribute('data-slot')).toBe('nav-rail')
  })
  it.each(SIDEBAR_STATES)(
    'passes data-state %s through as the product gives it, and sets no state of its own',
    (state) => {
      render(<Sidebar aria-label="Account" data-state={state} />)
      expect(screen.getByRole('complementary').getAttribute('data-state')).toBe(state)
    },
  )
  it('sets no data-state when the product passes none', () => {
    render(<Sidebar aria-label="Account" />)
    expect(screen.getByRole('complementary').hasAttribute('data-state')).toBe(false)
  })
  it('renders its children straight inside the aside, with no provider or wrapper element around them', () => {
    const { container } = render(
      <Sidebar aria-label="Account">
        <nav aria-label="Pages" />
      </Sidebar>,
    )
    const rail = screen.getByRole('complementary')
    expect(container.firstElementChild).toBe(rail)
    expect(screen.getByRole('navigation').parentElement).toBe(rail)
  })
  it('is hidden below the switch, 304 wide from it and 84 when collapsed', () => {
    render(<Sidebar aria-label="Account" />)
    const classes = [...screen.getByRole('complementary').classList]
    expect(classes).toEqual(expect.arrayContaining(RAIL_CLASSES))
    expect(classes.filter((name) => /^(h-|min-h-|rounded)/.test(name))).toEqual([])
  })
  it('paints the rail as the elevated main Palette the sheet is, which draws no border', () => {
    render(<Sidebar aria-label="Account" />)
    const classes = [...screen.getByRole('complementary').classList]
    expect(classes).toEqual(expect.arrayContaining(ELEVATED_PAINT))
    expect(classes.filter((name) => name.startsWith('border'))).toEqual([])
  })
  it('lets a product class win through cn and hands its ref to the aside', () => {
    const ref = createRef<HTMLElement>()
    render(<Sidebar aria-label="Account" ref={ref} className="lg:w-356" />)
    const rail = screen.getByRole('complementary')
    expect(ref.current).toBe(rail)
    expect(rail.classList.contains('lg:w-356')).toBe(true)
    expect(rail.classList.contains('lg:w-304')).toBe(false)
  })
  it('renders its child as the root under asChild, with its slot, its classes and the state it is given', () => {
    render(
      <Sidebar asChild data-state="collapsed">
        <nav aria-label="Pages" className="bg-backdrop lg:w-356" />
      </Sidebar>,
    )
    const nav = screen.getByRole('navigation', { name: 'Pages' })
    expect(nav.getAttribute('data-slot')).toBe('sidebar')
    expect(nav.getAttribute('data-state')).toBe('collapsed')
    expect(nav.classList.contains('group/sidebar')).toBe(true)
    expect(nav.classList.contains('lg:w-356')).toBe(true)
    expect(nav.classList.contains('lg:w-304')).toBe(false)
    expect(nav.classList.contains('bg-backdrop')).toBe(true)
    expect(nav.classList.contains('bg-(--palette-main-darker)')).toBe(false)
  })
})
