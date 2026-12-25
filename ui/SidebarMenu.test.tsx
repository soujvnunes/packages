import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SidebarMenu } from './SidebarMenu'
afterEach(cleanup)
describe('SidebarMenu', () => {
  it('renders a list that carries the sidebar-menu slot', () => {
    render(
      <SidebarMenu>
        <li>Purchases</li>
      </SidebarMenu>,
    )
    const list = screen.getByRole('list')
    expect(list.tagName).toBe('UL')
    expect(list.getAttribute('data-slot')).toBe('sidebar-menu')
  })
  it('lets a data-slot the caller passes win over its own', () => {
    render(<SidebarMenu data-slot="pages" />)
    expect(screen.getByRole('list').getAttribute('data-slot')).toBe('pages')
  })
  it('stacks its items 4 apart', () => {
    render(<SidebarMenu />)
    expect([...screen.getByRole('list').classList]).toEqual(
      expect.arrayContaining(['flex', 'flex-col', 'gap-4']),
    )
  })
  it('renders its child as the root under asChild, with the slot and a child class that wins', () => {
    render(
      <SidebarMenu asChild>
        <ol className="gap-8" />
      </SidebarMenu>,
    )
    const list = screen.getByRole('list')
    expect(list.tagName).toBe('OL')
    expect(list.getAttribute('data-slot')).toBe('sidebar-menu')
    expect(list.classList.contains('gap-8')).toBe(true)
    expect(list.classList.contains('gap-4')).toBe(false)
  })
})
