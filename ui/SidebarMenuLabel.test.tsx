import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SidebarMenuLabel } from './SidebarMenuLabel'
afterEach(cleanup)
describe('SidebarMenuLabel', () => {
  it('renders a span that carries the sidebar-menu-label slot and stays only for a screen reader on a collapsed rail', () => {
    render(<SidebarMenuLabel>Purchases</SidebarMenuLabel>)
    const label = screen.getByText('Purchases')
    expect(label.tagName).toBe('SPAN')
    expect(label.getAttribute('data-slot')).toBe('sidebar-menu-label')
    expect([...label.classList]).toEqual(['group-data-[state=collapsed]/sidebar:sr-only'])
  })
  it('lets a data-slot the caller passes win over its own', () => {
    render(<SidebarMenuLabel data-slot="purchases-label">Purchases</SidebarMenuLabel>)
    expect(screen.getByText('Purchases').getAttribute('data-slot')).toBe('purchases-label')
  })
  it('renders its child as the root under asChild, with the slot and both classes', () => {
    render(
      <SidebarMenuLabel asChild>
        <strong className="truncate">Purchases</strong>
      </SidebarMenuLabel>,
    )
    const label = screen.getByText('Purchases')
    expect(label.tagName).toBe('STRONG')
    expect(label.getAttribute('data-slot')).toBe('sidebar-menu-label')
    expect([...label.classList]).toEqual(['group-data-[state=collapsed]/sidebar:sr-only', 'truncate'])
  })
})
