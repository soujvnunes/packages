import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SidebarGroup } from './SidebarGroup'
afterEach(cleanup)
describe('SidebarGroup', () => {
  it('renders a div that carries the sidebar-group slot around its children', () => {
    const { container } = render(<SidebarGroup>Auctions</SidebarGroup>)
    const root = container.firstElementChild
    expect(root?.tagName).toBe('DIV')
    expect(root?.getAttribute('data-slot')).toBe('sidebar-group')
    expect(root?.textContent).toBe('Auctions')
  })
  it('lets a data-slot the caller passes win over its own', () => {
    const { container } = render(<SidebarGroup data-slot="auctions" />)
    expect(container.firstElementChild?.getAttribute('data-slot')).toBe('auctions')
  })
  it('stacks its label and menu 4 apart inside a padding of 12', () => {
    const { container } = render(<SidebarGroup />)
    expect([...(container.firstElementChild?.classList ?? [])]).toEqual(
      expect.arrayContaining(['flex', 'flex-col', 'gap-4', 'p-12']),
    )
  })
  it('wires no id and no role, and passes the group role and label a product gives it', () => {
    const { container, rerender } = render(<SidebarGroup />)
    const root = container.firstElementChild
    expect(root?.hasAttribute('role')).toBe(false)
    expect(root?.hasAttribute('aria-labelledby')).toBe(false)
    expect(root?.hasAttribute('id')).toBe(false)
    rerender(
      <SidebarGroup role="group" aria-labelledby="auctions-label">
        <p id="auctions-label">Auctions</p>
      </SidebarGroup>,
    )
    expect(screen.getByRole('group', { name: 'Auctions' }).getAttribute('data-slot')).toBe(
      'sidebar-group',
    )
  })
  it('renders its child as the root under asChild, with the slot and a child class that wins', () => {
    render(
      <SidebarGroup asChild>
        <section aria-label="Auctions" className="p-16" />
      </SidebarGroup>,
    )
    const section = screen.getByRole('region', { name: 'Auctions' })
    expect(section.getAttribute('data-slot')).toBe('sidebar-group')
    expect(section.classList.contains('p-16')).toBe(true)
    expect(section.classList.contains('p-12')).toBe(false)
  })
})
