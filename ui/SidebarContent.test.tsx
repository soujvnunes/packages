import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SidebarContent } from './SidebarContent'
afterEach(cleanup)
describe('SidebarContent', () => {
  it('renders a div that carries the sidebar-content slot around its children', () => {
    const { container } = render(<SidebarContent>Pages</SidebarContent>)
    const root = container.firstElementChild
    expect(root?.tagName).toBe('DIV')
    expect(root?.getAttribute('data-slot')).toBe('sidebar-content')
    expect(root?.textContent).toBe('Pages')
  })
  it('lets a data-slot the caller passes win over its own', () => {
    const { container } = render(<SidebarContent data-slot="pages" />)
    expect(container.firstElementChild?.getAttribute('data-slot')).toBe('pages')
  })
  it('is the positioned scroll pane that fills what the header and footer leave', () => {
    const { container } = render(<SidebarContent />)
    expect([...(container.firstElementChild?.classList ?? [])]).toEqual(
      expect.arrayContaining(['relative', 'flex', 'min-h-0', 'flex-1', 'flex-col', 'overflow-y-auto']),
    )
  })
  it('renders its child as the root under asChild, with the slot and a child class that wins', () => {
    render(
      <SidebarContent asChild>
        <nav aria-label="Pages" className="overflow-y-scroll" />
      </SidebarContent>,
    )
    const nav = screen.getByRole('navigation', { name: 'Pages' })
    expect(nav.getAttribute('data-slot')).toBe('sidebar-content')
    expect(nav.classList.contains('overflow-y-scroll')).toBe(true)
    expect(nav.classList.contains('overflow-y-auto')).toBe(false)
  })
})
