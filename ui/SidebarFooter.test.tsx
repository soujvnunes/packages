import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SidebarFooter } from './SidebarFooter'
afterEach(cleanup)
describe('SidebarFooter', () => {
  it('renders a div that carries the sidebar-footer slot around its children', () => {
    const { container } = render(<SidebarFooter>Signed in</SidebarFooter>)
    const root = container.firstElementChild
    expect(root?.tagName).toBe('DIV')
    expect(root?.getAttribute('data-slot')).toBe('sidebar-footer')
    expect(root?.textContent).toBe('Signed in')
  })
  it('lets a data-slot the caller passes win over its own', () => {
    const { container } = render(<SidebarFooter data-slot="account" />)
    expect(container.firstElementChild?.getAttribute('data-slot')).toBe('account')
  })
  it('stacks its items 4 apart inside a padding of 12, and never shrinks under the scroll pane', () => {
    const { container } = render(<SidebarFooter />)
    expect([...(container.firstElementChild?.classList ?? [])]).toEqual(
      expect.arrayContaining(['flex', 'shrink-0', 'flex-col', 'gap-4', 'p-12']),
    )
  })
  it('renders its child as the root under asChild, with the slot and a child class that wins', () => {
    render(
      <SidebarFooter asChild>
        <footer className="p-16" />
      </SidebarFooter>,
    )
    const footer = screen.getByRole('contentinfo')
    expect(footer.getAttribute('data-slot')).toBe('sidebar-footer')
    expect(footer.classList.contains('p-16')).toBe(true)
    expect(footer.classList.contains('p-12')).toBe(false)
  })
})
