import { cleanup, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Icon, type IconNode } from './Icon'
import { SidebarTrigger } from './SidebarTrigger'
afterEach(cleanup)
const PANEL: IconNode = [['path', { d: 'M9 4v16', key: 'rail' }]]
describe('SidebarTrigger', () => {
  it('renders the Button itself as an icon button that carries the sidebar-trigger slot', () => {
    render(<SidebarTrigger aria-label="Collapse the menu" startItem={<Icon iconNode={PANEL} />} />)
    const button = screen.getByRole('button', { name: 'Collapse the menu' })
    expect(button.getAttribute('data-slot')).toBe('sidebar-trigger')
    expect(button.classList.contains('size-(--button-height)')).toBe(true)
    expect(button.querySelector('[data-slot="icon"]')).not.toBeNull()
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
      <SidebarTrigger asChild aria-label="Open the menu" startItem={<Icon iconNode={PANEL} />}>
        <a href="/account/drawer" />
      </SidebarTrigger>,
    )
    const link = screen.getByRole('link', { name: 'Open the menu' })
    expect(link.getAttribute('href')).toBe('/account/drawer')
    expect(link.getAttribute('data-slot')).toBe('sidebar-trigger')
    expect(link.classList.contains('size-(--button-height)')).toBe(true)
    expect(screen.queryByRole('button')).toBeNull()
  })
})
