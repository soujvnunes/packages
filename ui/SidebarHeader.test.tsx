import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SidebarHeader } from './SidebarHeader'
afterEach(cleanup)
describe('SidebarHeader', () => {
  it('renders a div that carries the sidebar-header slot around its children', () => {
    const { container } = render(<SidebarHeader>Autograf</SidebarHeader>)
    const root = container.firstElementChild
    expect(root?.tagName).toBe('DIV')
    expect(root?.getAttribute('data-slot')).toBe('sidebar-header')
    expect(root?.textContent).toBe('Autograf')
  })
  it('lets a data-slot the caller passes win over its own', () => {
    const { container } = render(<SidebarHeader data-slot="brand" />)
    expect(container.firstElementChild?.getAttribute('data-slot')).toBe('brand')
  })
  it('stacks its items 4 apart inside a padding of 12, and never shrinks under the scroll pane', () => {
    const { container } = render(<SidebarHeader />)
    expect([...(container.firstElementChild?.classList ?? [])]).toEqual(
      expect.arrayContaining(['flex', 'shrink-0', 'flex-col', 'gap-4', 'p-12']),
    )
  })
  it('renders its child as the root under asChild, with the slot and a child class that wins', () => {
    render(
      <SidebarHeader asChild>
        <header className="p-16" />
      </SidebarHeader>,
    )
    const header = screen.getByRole('banner')
    expect(header.getAttribute('data-slot')).toBe('sidebar-header')
    expect(header.classList.contains('p-16')).toBe(true)
    expect(header.classList.contains('p-12')).toBe(false)
  })
})
