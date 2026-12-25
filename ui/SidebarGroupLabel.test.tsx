import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SidebarGroupLabel } from './SidebarGroupLabel'
afterEach(cleanup)
describe('SidebarGroupLabel', () => {
  it('renders a paragraph that carries the sidebar-group-label slot', () => {
    render(<SidebarGroupLabel>Auctions</SidebarGroupLabel>)
    const label = screen.getByText('Auctions')
    expect(label.tagName).toBe('P')
    expect(label.getAttribute('data-slot')).toBe('sidebar-group-label')
  })
  it('lets a data-slot the caller passes win over its own', () => {
    render(<SidebarGroupLabel data-slot="auctions-label">Auctions</SidebarGroupLabel>)
    expect(screen.getByText('Auctions').getAttribute('data-slot')).toBe('auctions-label')
  })
  it('reads as an uppercase label in the text of a flattened main Palette, and hides on a collapsed rail', () => {
    render(<SidebarGroupLabel>Auctions</SidebarGroupLabel>)
    expect([...screen.getByText('Auctions').classList].sort()).toEqual(
      [
        'text-label',
        'uppercase',
        'text-(--palette-main-light)',
        'light:text-(--palette-main-dark)',
        'group-data-[state=collapsed]/sidebar:hidden',
      ].sort(),
    )
  })
  it('renders its child as the root under asChild, so a group label can be a heading', () => {
    render(
      <SidebarGroupLabel asChild>
        <h2 className="text-accent light:text-accent">Auctions</h2>
      </SidebarGroupLabel>,
    )
    const heading = screen.getByRole('heading', { level: 2, name: 'Auctions' })
    expect(heading.getAttribute('data-slot')).toBe('sidebar-group-label')
    expect([...heading.classList].sort()).toEqual(
      [
        'text-label',
        'uppercase',
        'text-accent',
        'light:text-accent',
        'group-data-[state=collapsed]/sidebar:hidden',
      ].sort(),
    )
  })
})
