import { createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Badge } from './Badge'
import { BUTTON_TONES, Button } from './Button'
import { Icon, type IconNode } from './Icon'
const DOT: IconNode = [['circle', { cx: '12', cy: '12', r: '8', key: 'dot' }]]
const classesOf = (element: Element | null) => element?.getAttribute('class')?.split(' ') ?? []
const badgeOf = (container: HTMLElement) => {
  const badge = container.querySelector('[data-slot="badge"]')
  if (!(badge instanceof HTMLElement)) throw new Error('The badge root is missing.')
  return badge
}
afterEach(cleanup)
describe('Badge', () => {
  it('renders a span with the badge slot, carrying the classes of the sm Button', () => {
    const { container } = render(<Badge>New</Badge>)
    const badge = badgeOf(container)
    expect(badge.tagName).toBe('SPAN')
    expect(badge.textContent).toBe('New')
    expect(classesOf(badge)).toEqual(
      expect.arrayContaining([
        'button-size-sm',
        'min-h-(--button-height)',
        'rounded-(--button-radius)',
        'px-(--button-px)',
        'text-label',
        'uppercase',
      ]),
    )
  })
  it('takes no pointer events and no hover or focus style, since a small Button is the interactive one', () => {
    const { container } = render(<Badge tone="main">New</Badge>)
    const classes = classesOf(badgeOf(container))
    expect(classes).toContain('pointer-events-none')
    expect(classes.filter((name) => /^(hover|focus-visible):/.test(name))).toEqual([])
    expect(classes).not.toContain('cursor-pointer')
  })
  it('is not focusable', () => {
    const { container } = render(<Badge>New</Badge>)
    const badge = badgeOf(container)
    expect(badge.hasAttribute('tabindex')).toBe(false)
    badge.focus()
    expect(document.activeElement).not.toBe(badge)
  })
  it.each(BUTTON_TONES)('paints the %s tone from its own variables, which the theme maps', (tone) => {
    const { container } = render(<Badge tone={tone}>New</Badge>)
    const classes = classesOf(badgeOf(container))
    expect(classes).toEqual(
      expect.arrayContaining([
        `text-(--badge-${tone}-text-color)`,
        `bg-(--badge-${tone}-background-color)`,
        `border-(--badge-${tone}-border-color)`,
      ]),
    )
    expect(
      classes.filter((name) => name.includes('--button-') && /^(bg|text|border)-/.test(name)),
    ).toEqual([])
  })
  it('reads its text colour from its own variable with no tone, and paints no fill', () => {
    const { container } = render(<Badge>New</Badge>)
    const classes = classesOf(badgeOf(container))
    expect(classes).toEqual(expect.arrayContaining(['text-(--badge-text-color)', 'border-transparent']))
    expect(classes.filter((name) => name.startsWith('bg-'))).toEqual([])
  })
  it('renders its items around its text, and keeps an invisible twin of a lone one', () => {
    const { container } = render(<Badge startItem={<Icon iconNode={DOT} size="control" />}>Live</Badge>)
    const badge = badgeOf(container)
    expect([...badge.children].map((child) => child.getAttribute('data-slot'))).toEqual([
      'icon',
      'button-end-item',
    ])
    expect(badge.lastElementChild?.getAttribute('aria-hidden')).toBe('true')
    expect(badge.lastElementChild?.firstElementChild?.getAttribute('data-slot')).toBe('icon')
    expect(classesOf(badge)).toContain('px-(--button-item-px)')
  })
  it('lets no variant key reach the DOM', () => {
    const { container } = render(
      <Badge tone="success" startItem="A">
        New
      </Badge>,
    )
    expect(badgeOf(container).getAttributeNames().sort()).toEqual(['class', 'data-slot'])
  })
  it('lets a slot the caller passes win, and a class the caller passes replace its own of the same group', () => {
    render(
      <Badge data-slot="lot-badge" className="px-8">
        New
      </Badge>,
    )
    const badge = screen.getByText('New')
    expect(badge.getAttribute('data-slot')).toBe('lot-badge')
    expect(classesOf(badge)).toContain('px-8')
    expect(classesOf(badge)).not.toContain('px-(--button-px)')
  })
  it('stands as a direct child of a Button, so it reads the radius and the height the Button publishes', () => {
    render(
      <Button>
        <Badge>New</Badge>
        Lot 12
      </Button>,
    )
    expect(screen.getByText('New').parentElement).toBe(screen.getByRole('button'))
  })
  it('hands its ref to the span as a plain prop', () => {
    const ref = createRef<HTMLSpanElement>()
    const { container } = render(<Badge ref={ref}>New</Badge>)
    expect(ref.current).toBe(badgeOf(container))
  })
})
