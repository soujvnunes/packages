import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SidebarMenuItem } from './SidebarMenuItem'
afterEach(cleanup)
describe('SidebarMenuItem', () => {
  it('renders a list item that carries the sidebar-menu-item slot and no class of its own', () => {
    render(
      <ul>
        <SidebarMenuItem>Purchases</SidebarMenuItem>
      </ul>,
    )
    const item = screen.getByRole('listitem')
    expect(item.tagName).toBe('LI')
    expect(item.getAttribute('data-slot')).toBe('sidebar-menu-item')
    expect(item.hasAttribute('class')).toBe(false)
  })
  it('lets a data-slot and a class the caller passes through', () => {
    render(
      <ul>
        <SidebarMenuItem data-slot="purchases" className="relative" />
      </ul>,
    )
    const item = screen.getByRole('listitem')
    expect(item.getAttribute('data-slot')).toBe('purchases')
    expect(item.getAttribute('class')).toBe('relative')
  })
  it('renders its child as the root under asChild, with the slot and the child class', () => {
    render(
      <ul>
        <SidebarMenuItem asChild className="relative">
          <li className="flex">Purchases</li>
        </SidebarMenuItem>
      </ul>,
    )
    const item = screen.getByRole('listitem')
    expect(item.getAttribute('data-slot')).toBe('sidebar-menu-item')
    expect([...item.classList]).toEqual(['relative', 'flex'])
  })
})
