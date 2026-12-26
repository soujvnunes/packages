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
  'group-data-[state=collapsed]/sidebar:px-(--structure-slot-px)',
  'group-data-[state=collapsed]/sidebar:*:last:hidden',
]
const CURRENT_PAINT = [
  'aria-[current]:not-aria-[current=false]:bg-(--palette-main-dark)',
  'aria-[current]:not-aria-[current=false]:text-(--palette-main-lightest)',
  'light:aria-[current]:not-aria-[current=false]:bg-(--palette-main-light)',
  'light:aria-[current]:not-aria-[current=false]:text-(--palette-main-darkest)',
]
const AT_REST = 'not-[[aria-current]:not([aria-current=false])]:'
describe('SidebarMenuButton', () => {
  it('renders the wide Structure across its row, which carries the sidebar-menu-button slot', () => {
    render(
      <SidebarMenuButton>
        <SidebarMenuLabel>Purchases</SidebarMenuLabel>
      </SidebarMenuButton>,
    )
    const button = screen.getByRole('button', { name: 'Purchases' })
    expect(button.tagName).toBe('BUTTON')
    expect(button.getAttribute('data-slot')).toBe('sidebar-menu-button')
    expect([...button.classList]).toEqual(
      expect.arrayContaining(['flex', 'w-full', 'min-h-(--structure-height)', 'px-(--structure-px)']),
    )
    expect(button.classList.contains('inline-flex')).toBe(false)
  })
  it.each([undefined, null])('takes the md size when the caller names %s', (size) => {
    render(<SidebarMenuButton size={size}>Purchases</SidebarMenuButton>)
    expect(screen.getByRole('button').classList.contains('structure-size-md')).toBe(true)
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
  it('centres its left slot alone on a collapsed rail', () => {
    render(<SidebarMenuButton>Purchases</SidebarMenuButton>)
    expect([...screen.getByRole('button').classList]).toEqual(expect.arrayContaining(COLLAPSED_CLASSES))
  })
  it('paints its text and no ground at rest, and the filled main Palette on the current page', () => {
    render(<SidebarMenuButton>Purchases</SidebarMenuButton>)
    const classes = [...screen.getByRole('button').classList]
    expect(classes).toEqual(
      expect.arrayContaining([
        `${AT_REST}text-(--palette-main-light)`,
        `light:${AT_REST}text-(--palette-main-dark)`,
        ...CURRENT_PAINT,
      ]),
    )
    const atRest = classes.map((name) => name.replace('light:', '').replace(AT_REST, ''))
    expect(atRest.filter((name) => /^(bg-\(|border|inset-ring)/.test(name))).toEqual([])
  })
  it('carries the label type, and the pointer, focus and disabled states of a responsive Palette', () => {
    render(<SidebarMenuButton>Purchases</SidebarMenuButton>)
    expect([...screen.getByRole('button').classList]).toEqual(
      expect.arrayContaining([
        'text-label',
        'uppercase',
        'cursor-pointer',
        'hover:from-main-10',
        'active:from-main-20',
        'focus-visible:outline-2',
        'focus-visible:outline-main-60',
        'disabled:pointer-events-none',
        'disabled:opacity-40',
        'aria-disabled:opacity-40',
      ]),
    )
  })
  it('lets a class the caller passes replace the paint and the type it sets', () => {
    render(
      <SidebarMenuButton className="text-legend not-[[aria-current]:not([aria-current=false])]:text-accent">
        Purchases
      </SidebarMenuButton>,
    )
    const { classList } = screen.getByRole('button')
    expect(classList.contains('text-legend')).toBe(true)
    expect(classList.contains(`${AT_REST}text-accent`)).toBe(true)
    expect(classList.contains('text-label')).toBe(false)
    expect(classList.contains(`${AT_REST}text-(--palette-main-light)`)).toBe(false)
  })
  it('sets its label beside its left slot, never centred between the two slots', () => {
    render(<SidebarMenuButton leftSlot={<Icon iconNode={DOT} />}>Purchases</SidebarMenuButton>)
    const classes = [...screen.getByRole('button').classList]
    expect(classes).not.toContain('justify-center')
    expect(classes).not.toContain('*:first:me-auto')
  })
  it('gives the empty left side no room, so a label with only a right slot starts at the edge', () => {
    render(<SidebarMenuButton rightSlot={<Icon iconNode={DOT} />}>Purchases</SidebarMenuButton>)
    const left = screen.getByRole('button').querySelector('[data-slot="left-slot"]')
    expect(left?.getAttribute('class')).toBe('hidden')
    expect(left?.getAttribute('aria-hidden')).toBe('true')
  })
  it('keeps the empty right side as its last child, which a collapsed rail hides in place of the label', () => {
    render(
      <SidebarMenuButton leftSlot={<Icon iconNode={DOT} />}>
        <SidebarMenuLabel>Purchases</SidebarMenuLabel>
      </SidebarMenuButton>,
    )
    const button = screen.getByRole('button', { name: 'Purchases' })
    expect(button.lastElementChild?.getAttribute('data-slot')).toBe('right-slot')
  })
  it('passes the size and the slots on to the Structure', () => {
    render(
      <SidebarMenuButton
        size="lg"
        leftSlot={<Icon iconNode={DOT} aria-label="Left" />}
        rightSlot={<Icon iconNode={DOT} aria-label="Right" />}>
        <SidebarMenuLabel>Purchases</SidebarMenuLabel>
      </SidebarMenuButton>,
    )
    const button = screen.getByRole('button')
    expect(button.classList.contains('structure-size-lg')).toBe(true)
    expect([...button.children].map((child) => child.getAttribute('data-slot'))).toEqual([
      'icon',
      'sidebar-menu-label',
      'icon',
    ])
  })
  it('declares no structural variable and applies no size utility beside the one of its Structure', () => {
    render(<SidebarMenuButton>Purchases</SidebarMenuButton>)
    const button = screen.getByRole('button')
    expect(button.getAttribute('style')).toBeNull()
    const sizes = [...button.classList].filter((name) =>
      /^(structure-size-|(min-)?[hw]-\d|size-\d)/.test(name),
    )
    expect(sizes).toEqual(['structure-size-md'])
  })
  it('renders its child as the root under asChild, a link to the page for instance', () => {
    render(
      <SidebarMenuButton asChild isActive leftSlot={<Icon iconNode={DOT} />}>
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
