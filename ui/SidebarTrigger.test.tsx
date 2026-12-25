import { cleanup, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Icon, type IconNode } from './Icon'
import { SidebarTrigger } from './SidebarTrigger'
afterEach(cleanup)
const PANEL: IconNode = [['path', { d: 'M9 4v16', key: 'rail' }]]
describe('SidebarTrigger', () => {
  it('renders the square Structure, which carries the sidebar-trigger slot', () => {
    render(<SidebarTrigger aria-label="Collapse the menu" leftSlot={<Icon iconNode={PANEL} />} />)
    const button = screen.getByRole('button', { name: 'Collapse the menu' })
    expect(button.getAttribute('data-slot')).toBe('sidebar-trigger')
    expect(button.classList.contains('size-(--structure-height)')).toBe(true)
    expect(button.querySelector('[data-slot="icon"]')).not.toBeNull()
  })
  it.each([
    [undefined, 'structure-size-medium'],
    [null, 'structure-size-medium'],
    ['large', 'structure-size-large'],
  ] as const)('draws the size %s as %s, medium when the caller names none', (size, name) => {
    render(<SidebarTrigger aria-label="Menu" size={size} />)
    expect(screen.getByRole('button').classList.contains(name)).toBe(true)
  })
  it('paints its icon and no ground as a flattened main Palette, with its pointer, focus and disabled states', () => {
    render(<SidebarTrigger aria-label="Menu" />)
    const classes = [...screen.getByRole('button').classList]
    expect(classes).toEqual(
      expect.arrayContaining([
        'text-(--palette-main-light)',
        'light:text-(--palette-main-dark)',
        'cursor-pointer',
        'hover:from-main-10',
        'active:from-main-20',
        'focus-visible:outline-2',
        'focus-visible:outline-main-60',
        'disabled:pointer-events-none',
        'disabled:opacity-40',
      ]),
    )
    expect(classes.filter((name) => /^((light:)?bg-\(|border)/.test(name))).toEqual([])
  })
  it('centres itself in the header of a collapsed rail, so its icon lines up with the menu icons', () => {
    render(<SidebarTrigger aria-label="Expand the menu" className="order-last" />)
    expect([...screen.getByRole('button').classList]).toEqual(
      expect.arrayContaining(['group-data-[state=collapsed]/sidebar:self-center', 'order-last']),
    )
  })
  it('lets a data-slot the caller passes win over its own', () => {
    render(<SidebarTrigger aria-label="Menu" data-slot="nav-trigger" />)
    expect(screen.getByRole('button').getAttribute('data-slot')).toBe('nav-trigger')
  })
  it('calls the onClick the product passes', async () => {
    const onClick = vi.fn()
    render(<SidebarTrigger aria-label="Collapse the menu" onClick={onClick} />)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
  it('renders its child as the root under asChild, a link to the route of the phone form', () => {
    render(
      <SidebarTrigger asChild aria-label="Open the menu" leftSlot={<Icon iconNode={PANEL} />}>
        <a href="/account/drawer" />
      </SidebarTrigger>,
    )
    const link = screen.getByRole('link', { name: 'Open the menu' })
    expect(link.getAttribute('href')).toBe('/account/drawer')
    expect(link.getAttribute('data-slot')).toBe('sidebar-trigger')
    expect(link.classList.contains('size-(--structure-height)')).toBe(true)
    expect(screen.queryByRole('button')).toBeNull()
  })
})
