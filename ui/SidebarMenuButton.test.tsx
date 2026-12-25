import { createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Icon, type IconNode } from './Icon'
import { SidebarMenuButton } from './SidebarMenuButton'
import { SidebarMenuLabel } from './SidebarMenuLabel'
afterEach(cleanup)
const DOT: IconNode = [['circle', { cx: '12', cy: '12', r: '4', key: 'dot' }]]
const attributesOf = (element: Element) =>
  Object.fromEntries([...element.attributes].map(({ name, value }) => [name, value]))
const COLLAPSED_CLASSES = [
  'group-data-[state=collapsed]/sidebar:justify-center',
  'group-data-[state=collapsed]/sidebar:*:last:hidden',
]
describe('SidebarMenuButton', () => {
  it('renders the Button itself as a full-width button that carries the sidebar-menu-button slot', () => {
    render(
      <SidebarMenuButton>
        <SidebarMenuLabel>Purchases</SidebarMenuLabel>
      </SidebarMenuButton>,
    )
    const button = screen.getByRole('button', { name: 'Purchases' })
    expect(button.tagName).toBe('BUTTON')
    expect(button.getAttribute('data-slot')).toBe('sidebar-menu-button')
    expect([...button.classList]).toEqual(expect.arrayContaining(['flex', 'w-full', 'button-size-md']))
  })
  it('lets a data-slot the caller passes win over its own', () => {
    render(<SidebarMenuButton data-slot="purchases">Purchases</SidebarMenuButton>)
    expect(screen.getByRole('button').getAttribute('data-slot')).toBe('purchases')
  })
  it('sets aria-current page and no other attribute when active, and never puts isActive on the DOM', () => {
    render(<SidebarMenuButton>Purchases</SidebarMenuButton>)
    const idle = attributesOf(screen.getByRole('button'))
    cleanup()
    render(<SidebarMenuButton isActive>Purchases</SidebarMenuButton>)
    const active = screen.getByRole('button')
    expect(attributesOf(active)).toEqual({ ...idle, 'aria-current': 'page' })
    expect(active.hasAttribute('isactive')).toBe(false)
    expect(active.hasAttribute('isActive')).toBe(false)
  })
  it('keeps an aria-current the caller passes when it is not active', () => {
    render(<SidebarMenuButton aria-current="step">Purchases</SidebarMenuButton>)
    expect(screen.getByRole('button').getAttribute('aria-current')).toBe('step')
  })
  it('paints the current page from its own variable, and centres its start item alone on a collapsed rail', () => {
    render(<SidebarMenuButton>Purchases</SidebarMenuButton>)
    expect([...screen.getByRole('button').classList]).toEqual(
      expect.arrayContaining([
        'aria-[current=page]:bg-(--sidebar-menu-button-background-color--current)',
        ...COLLAPSED_CLASSES,
      ]),
    )
  })
  it('sets its label beside its start item, never centred between the start item and the end slot', () => {
    render(<SidebarMenuButton startItem={<Icon iconNode={DOT} />}>Purchases</SidebarMenuButton>)
    const classes = [...screen.getByRole('button').classList]
    expect(classes).toEqual(expect.arrayContaining(['justify-start', '*:me-0']))
    expect(classes).not.toContain('justify-center')
  })
  it('hides the invisible start twin of an end item, so a label with only an end item starts at the edge', () => {
    render(<SidebarMenuButton endItem={<Icon iconNode={DOT} />}>Purchases</SidebarMenuButton>)
    const button = screen.getByRole('button')
    expect([...button.classList]).toContain('*:data-[slot=button-start-item]:aria-hidden:hidden')
    const first = button.firstElementChild
    expect(first?.getAttribute('data-slot')).toBe('button-start-item')
    expect(first?.getAttribute('aria-hidden')).toBe('true')
  })
  it('passes the size, the tone and the items on to the Button', () => {
    render(
      <SidebarMenuButton
        size="lg"
        tone="main"
        startItem={<Icon iconNode={DOT} aria-label="Start" />}
        endItem={<Icon iconNode={DOT} aria-label="End" />}>
        <SidebarMenuLabel>Purchases</SidebarMenuLabel>
      </SidebarMenuButton>,
    )
    const button = screen.getByRole('button')
    expect([...button.classList]).toEqual(
      expect.arrayContaining(['button-size-lg', 'bg-(--button-main-background-color)']),
    )
    expect([...button.children].map((child) => child.getAttribute('data-slot'))).toEqual([
      'icon',
      'sidebar-menu-label',
      'icon',
    ])
  })
  it('declares no structural variable and applies no size utility beside the one of its Button', () => {
    render(<SidebarMenuButton>Purchases</SidebarMenuButton>)
    const button = screen.getByRole('button')
    expect(button.getAttribute('style')).toBeNull()
    const sizes = [...button.classList].filter((name) =>
      /^(button-size-|(min-)?[hw]-\d|size-\d)/.test(name),
    )
    expect(sizes).toEqual(['button-size-md'])
  })
  it('renders its child as the root under asChild, a link to the page for instance', () => {
    render(
      <SidebarMenuButton asChild isActive startItem={<Icon iconNode={DOT} />}>
        <a href="/purchases">
          <SidebarMenuLabel>Purchases</SidebarMenuLabel>
        </a>
      </SidebarMenuButton>,
    )
    const link = screen.getByRole('link', { name: 'Purchases' })
    expect(link.getAttribute('href')).toBe('/purchases')
    expect(link.getAttribute('data-slot')).toBe('sidebar-menu-button')
    expect(link.getAttribute('aria-current')).toBe('page')
    expect(link.classList.contains('w-full')).toBe(true)
    expect(screen.queryByRole('button')).toBeNull()
  })
  it('hands its ref to the button as a plain prop', () => {
    const ref = createRef<HTMLButtonElement>()
    render(<SidebarMenuButton ref={ref}>Purchases</SidebarMenuButton>)
    expect(ref.current).toBe(screen.getByRole('button'))
  })
})
