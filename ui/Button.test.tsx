import { createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { BUTTON_KINDS, BUTTON_SIZES, BUTTON_TONES, Button } from './Button'
import { Icon, type IconNode } from './Icon'
const PLUS: IconNode = [['path', { d: 'M12 5v14M5 12h14', key: 'plus' }]]
const classesOf = (element: Element | null) => element?.getAttribute('class')?.split(' ') ?? []
const rootOf = (container: HTMLElement) => {
  const root = container.firstElementChild
  if (!root) throw new Error('The button root is missing.')
  return root
}
const childSlotsOf = (root: Element) =>
  [...root.children].map((child) => child.getAttribute('data-slot'))
const SIZE_UTILITIES = { sm: 'button-size-sm', md: 'button-size-md', lg: 'button-size-lg' } as const
const KIND_CLASSES = {
  text: ['inline-flex', 'min-h-(--button-height)', 'rounded-(--button-radius)', 'px-(--button-px)'],
  icon: ['inline-flex', 'size-(--button-height)', 'rounded-(--button-radius)'],
  card: ['inline-flex', 'flex-col', 'rounded-(--button-card-radius)', 'p-(--button-card-p)'],
  fullWidth: ['flex', 'w-full', 'min-h-(--button-height)', 'rounded-(--button-radius)'],
} as const
afterEach(cleanup)
describe('Button', () => {
  it('renders a button named by its label, of the md size and the text kind by default', () => {
    render(<Button>Place a bid</Button>)
    const button = screen.getByRole('button', { name: 'Place a bid' })
    expect(classesOf(button)).toEqual(
      expect.arrayContaining(['button-size-md', 'min-h-(--button-height)', 'px-(--button-px)']),
    )
  })
  it('defaults its type to button, so a button inside a form does not submit it', () => {
    render(<Button>Bid</Button>)
    expect(screen.getByRole('button').getAttribute('type')).toBe('button')
  })
  it('keeps the type it is given', () => {
    render(<Button type="submit">Bid</Button>)
    expect(screen.getByRole('button').getAttribute('type')).toBe('submit')
  })
  it.each(BUTTON_SIZES)(
    'applies the theme utility of the %s size beside the classes that read its values',
    (size) => {
      render(<Button size={size}>Bid</Button>)
      const classes = classesOf(screen.getByRole('button'))
      expect(classes).toContain(SIZE_UTILITIES[size])
      expect(classes).toEqual(
        expect.arrayContaining(['gap-(--button-gap)', 'rounded-(--button-radius)', 'px-(--button-px)']),
      )
      expect(classes.filter((name) => name.startsWith('button-size-'))).toEqual([SIZE_UTILITIES[size]])
    },
  )
  it.each(BUTTON_KINDS)('maps the %s kind to its layout classes', (kind) => {
    render(
      <Button kind={kind} aria-label="Add">
        <Icon iconNode={PLUS} size="control" />
      </Button>,
    )
    expect(classesOf(screen.getByRole('button'))).toEqual(
      expect.arrayContaining([...KIND_CLASSES[kind]]),
    )
  })
  it('gives the icon kind its height as its width and no inline padding', () => {
    render(
      <Button kind="icon" aria-label="Add">
        <Icon iconNode={PLUS} size="control" />
      </Button>,
    )
    const classes = classesOf(screen.getByRole('button'))
    expect(classes).toContain('size-(--button-height)')
    expect(classes.filter((name) => name.startsWith('px-'))).toEqual([])
  })
  it('sets its text in the label variant, upper case, at every size', () => {
    for (const size of BUTTON_SIZES) {
      const { container } = render(<Button size={size}>Bid</Button>)
      expect(classesOf(rootOf(container))).toEqual(expect.arrayContaining(['text-label', 'uppercase']))
      cleanup()
    }
  })
  it.each(BUTTON_TONES)(
    'paints the %s tone from the variables the theme maps for it, with no data-tone',
    (tone) => {
      render(<Button tone={tone}>Bid</Button>)
      const button = screen.getByRole('button')
      expect(classesOf(button)).toEqual(
        expect.arrayContaining([
          `text-(--button-${tone}-text-color)`,
          `bg-(--button-${tone}-background-color)`,
          `border-(--button-${tone}-border-color)`,
          `hover:bg-(--button-${tone}-background-color--hover)`,
        ]),
      )
      expect(button.getAttribute('data-tone')).toBeNull()
    },
  )
  it('paints no fill with no tone, and reads its text colour from the variable the theme maps', () => {
    render(<Button>Bid</Button>)
    const classes = classesOf(screen.getByRole('button'))
    expect(classes).toEqual(
      expect.arrayContaining(['border-transparent', 'text-(--button-text-color)']),
    )
    expect(classes.filter((name) => name.includes('bg-'))).toEqual([])
  })
  it('writes no alpha and no state as a fraction of the rest value on any class', () => {
    for (const tone of BUTTON_TONES) {
      const { container } = render(
        <Button tone={tone} stateful>
          Bid
        </Button>,
      )
      expect(
        classesOf(rootOf(container)).filter((name) => /\/\d|color-mix|opacity/.test(name)),
      ).toEqual([])
      cleanup()
    }
  })
  it('lets no variant key and no size or kind attribute reach the DOM', () => {
    render(
      <Button size="lg" kind="fullWidth" tone="main" stateful interactive startItem="A" endItem="B">
        Bid
      </Button>,
    )
    const attributes = screen.getByRole('button').getAttributeNames()
    expect(attributes.sort()).toEqual(['class', 'data-slot', 'type'])
  })
  it('carries data-slot button, and a data-slot the caller passes wins, so a composition names its slot', () => {
    const { rerender } = render(<Button>Bid</Button>)
    expect(screen.getByRole('button').getAttribute('data-slot')).toBe('button')
    rerender(<Button data-slot="sidebar-trigger">Bid</Button>)
    expect(screen.getByRole('button').getAttribute('data-slot')).toBe('sidebar-trigger')
  })
  it('renders the start and end items as direct children around the label, read by assistive technology', () => {
    render(
      <Button startItem={<Icon iconNode={PLUS} aria-label="Add" />} endItem="km">
        Distance
      </Button>,
    )
    const button = screen.getByRole('button', { name: /^Add\s*Distance\s*km$/ })
    expect(childSlotsOf(button)).toEqual(['icon', 'button-end-item'])
    expect(button.lastElementChild?.getAttribute('aria-hidden')).toBeNull()
    expect(button.firstElementChild?.getAttribute('aria-hidden')).toBeNull()
  })
  it('gives an element item its classes and leaves it the slot it names, so a Badge item stays a direct child of the root', () => {
    render(
      <Button startItem={<span data-slot="badge">New</span>} endItem="B">
        Lot 12
      </Button>,
    )
    const item = screen.getByRole('button').firstElementChild
    expect(item?.getAttribute('data-slot')).toBe('badge')
    expect(classesOf(item)).toContain('shrink-0')
  })
  it('pads the side that holds an item by the quarter of the height, and the bare label by half of it', () => {
    const { container, rerender } = render(<Button startItem="A">Bid</Button>)
    expect(classesOf(rootOf(container))).toContain('px-(--button-item-px)')
    expect(classesOf(rootOf(container))).not.toContain('px-(--button-px)')
    rerender(<Button>Bid</Button>)
    expect(classesOf(rootOf(container))).toContain('px-(--button-px)')
  })
  it('keeps an invisible twin of a lone start item at the end, so the label stays centred', () => {
    render(<Button startItem={<Icon iconNode={PLUS} />}>Bid</Button>)
    const button = screen.getByRole('button', { name: 'Bid' })
    expect(childSlotsOf(button)).toEqual(['icon', 'button-end-item'])
    const twin = button.lastElementChild
    expect(twin?.tagName).toBe('SPAN')
    expect(twin?.getAttribute('aria-hidden')).toBe('true')
    expect(classesOf(twin)).toEqual(expect.arrayContaining(['invisible', 'shrink-0']))
    expect(twin?.firstElementChild?.tagName).toBe('svg')
    expect(classesOf(button.firstElementChild)).not.toContain('invisible')
  })
  it('hides the twin of an item that ignores the props it is given, so the duplicate is neither seen nor read', () => {
    const Unit = () => <span>km</span>
    render(<Button endItem={<Unit />}>Distance</Button>)
    const button = screen.getByRole('button', { name: /^Distance\s*km$/ })
    const twin = button.firstElementChild
    expect(twin?.getAttribute('aria-hidden')).toBe('true')
    expect(classesOf(twin)).toContain('invisible')
    expect(twin?.textContent).toBe('km')
    expect(classesOf(button.lastElementChild)).not.toContain('invisible')
  })
  it('keeps the id and the ref of an item on the visible item alone, so the twin puts no second id in the document', () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <Button
        startItem={
          <span id="lot-unit" ref={ref}>
            km
          </span>
        }>
        Distance
      </Button>,
    )
    const button = screen.getByRole('button')
    expect(document.querySelectorAll('#lot-unit')).toHaveLength(1)
    expect(ref.current).toBe(button.firstElementChild)
    expect(button.lastElementChild?.firstElementChild?.hasAttribute('id')).toBe(false)
  })
  it('keeps an invisible twin of a lone end item at the start, and the twin of a text item is hidden from assistive technology', () => {
    render(<Button endItem="km">Distance</Button>)
    const button = screen.getByRole('button', { name: /^Distance\s*km$/ })
    const [twin, item] = [button.firstElementChild, button.lastElementChild]
    expect(twin?.getAttribute('data-slot')).toBe('button-start-item')
    expect(twin?.textContent).toBe('km')
    expect(twin?.getAttribute('aria-hidden')).toBe('true')
    expect(classesOf(twin)).toContain('invisible')
    expect(item?.getAttribute('aria-hidden')).toBeNull()
  })
  it('keeps no twin when both items are given, nor in the icon and card kinds', () => {
    const { container, rerender } = render(
      <Button startItem="A" endItem="B">
        Bid
      </Button>,
    )
    expect(container.querySelectorAll('.invisible')).toHaveLength(0)
    rerender(
      <Button kind="card" startItem="A">
        Bid
      </Button>,
    )
    expect(childSlotsOf(rootOf(container))).toEqual(['button-start-item'])
    rerender(
      <Button kind="icon" aria-label="Add" endItem="A">
        <Icon iconNode={PLUS} />
      </Button>,
    )
    expect(childSlotsOf(rootOf(container))).toEqual(['icon', 'button-end-item'])
  })
  it('renders no item slot for an item that renders nothing', () => {
    for (const item of [false, true, '', null]) {
      const { container } = render(
        <Button startItem={item} endItem={item}>
          Bid
        </Button>,
      )
      expect(rootOf(container).children).toHaveLength(0)
      cleanup()
    }
  })
  it('pushes the items of the fullWidth kind to its edges, so a lone end item and its twin keep the label centred', () => {
    render(
      <Button kind="fullWidth" endItem="B">
        Bid
      </Button>,
    )
    const button = screen.getByRole('button')
    expect(classesOf(button.firstElementChild)).toContain('me-auto')
    expect(classesOf(button.lastElementChild)).toContain('ms-auto')
  })
  it('takes no pointer events, no hover, focus or pressed style and leaves the tab order when not interactive', () => {
    render(
      <Button interactive={false} tone="main" stateful>
        Static
      </Button>,
    )
    const button = screen.getByRole('button')
    const classes = classesOf(button)
    expect(classes).toContain('pointer-events-none')
    expect(
      classes.filter((name) => /^(hover|focus-visible|aria-pressed|aria-selected|data-\[)/.test(name)),
    ).toEqual([])
    expect(button.tabIndex).toBe(-1)
  })
  it('takes a link it wraps out of the tab order when not interactive, since the link shows no focus ring then', () => {
    render(
      <Button asChild interactive={false}>
        <a href="#lots">Lots</a>
      </Button>,
    )
    const link = screen.getByRole('link', { name: 'Lots' })
    expect(link.tabIndex).toBe(-1)
    expect(classesOf(link).filter((name) => name.startsWith('focus-visible:'))).toEqual([])
  })
  it('takes a router link component it wraps out of the tab order when not interactive, since its type is no tag', () => {
    const RouterLink = ({ href, ...props }: React.ComponentProps<'a'>) => <a href={href} {...props} />
    render(
      <Button asChild interactive={false}>
        <RouterLink href="/lots">Lots</RouterLink>
      </Button>,
    )
    expect(screen.getByRole('link', { name: 'Lots' }).tabIndex).toBe(-1)
  })
  it('takes a component that renders a native button out of the tab order when not interactive, since the slot cannot see its tag', () => {
    const Trigger = (props: React.ComponentProps<'button'>) => <button {...props} />
    render(
      <Button asChild interactive={false}>
        <Trigger>Bids</Trigger>
      </Button>,
    )
    expect(screen.getByRole('button', { name: 'Bids' }).tabIndex).toBe(-1)
  })
  it('leaves a wrapped link in the tab order when interactive, and sets no tabindex on a span it wraps', () => {
    const { rerender } = render(
      <Button asChild>
        <a href="#lots">Lots</a>
      </Button>,
    )
    expect(screen.getByRole('link').hasAttribute('tabindex')).toBe(false)
    rerender(
      <Button asChild interactive={false}>
        <span>Lots</span>
      </Button>,
    )
    expect(screen.getByText('Lots').hasAttribute('tabindex')).toBe(false)
  })
  it('is focusable with a focus ring and a pointer when interactive, by default', () => {
    render(<Button>Bid</Button>)
    const button = screen.getByRole('button')
    expect(classesOf(button)).toEqual(
      expect.arrayContaining([
        'cursor-pointer',
        'focus-visible:outline-2',
        'focus-visible:outline-offset-2',
      ]),
    )
    expect(button.getAttribute('tabindex')).toBeNull()
  })
  it('paints the pressed, selected and active states only when stateful', () => {
    const { container, rerender } = render(
      <Button tone="accent" aria-pressed>
        Bid
      </Button>,
    )
    const stateClasses = () =>
      classesOf(rootOf(container)).filter((name) =>
        /^(aria-pressed|aria-selected|data-\[state=active\]):/.test(name),
      )
    expect(stateClasses()).toEqual([])
    rerender(
      <Button tone="accent" stateful aria-pressed>
        Bid
      </Button>,
    )
    expect(stateClasses()).toEqual([
      'aria-pressed:bg-(--button-accent-background-color--hover)',
      'aria-selected:bg-(--button-accent-background-color--hover)',
      'data-[state=active]:bg-(--button-accent-background-color--hover)',
    ])
  })
  it('paints the pressed, selected and active states from the faint neutral fill when stateful with no tone', () => {
    render(
      <Button asChild stateful>
        <button type="button" role="tab" aria-selected>
          Bids
        </button>
      </Button>,
    )
    const classes = classesOf(screen.getByRole('tab', { name: 'Bids', selected: true }))
    expect(
      classes.filter((name) => /^(aria-pressed|aria-selected|data-\[state=active\]):/.test(name)),
    ).toEqual([
      'aria-pressed:bg-(--color-neutral-10)',
      'aria-selected:bg-(--color-neutral-10)',
      'data-[state=active]:bg-(--color-neutral-10)',
    ])
  })
  it('takes no pointer event while disabled, so a disabled button shows no hover', () => {
    render(
      <Button tone="main" disabled>
        Bid
      </Button>,
    )
    const button = screen.getByRole('button')
    expect(button).toHaveProperty('disabled', true)
    expect(classesOf(button)).toEqual(
      expect.arrayContaining(['disabled:pointer-events-none', 'aria-disabled:pointer-events-none']),
    )
  })
  it.each(BUTTON_TONES)(
    'dims the text of a disabled %s button to the 60 step of its role text, so a person sees it will not respond',
    (tone) => {
      render(
        <Button tone={tone} disabled>
          Bid
        </Button>,
      )
      expect(classesOf(screen.getByRole('button'))).toEqual(
        expect.arrayContaining([
          `disabled:text-(--color-${tone}-text-60)`,
          `aria-disabled:text-(--color-${tone}-text-60)`,
        ]),
      )
    },
  )
  it('dims the text of a disabled button with no tone to the 60 step of neutral', () => {
    render(<Button disabled>Bid</Button>)
    expect(classesOf(screen.getByRole('button'))).toEqual(
      expect.arrayContaining([
        'disabled:text-(--color-neutral-60)',
        'aria-disabled:text-(--color-neutral-60)',
      ]),
    )
  })
  it('renders the child element with asChild, carrying its classes, its slot and the items', () => {
    render(
      <Button asChild tone="main" startItem="A" className="col-span-full">
        <a href="#lot-12" className="underline">
          Lot 12
        </a>
      </Button>,
    )
    const link = screen.getByRole('link', { name: /^A\s*Lot 12$/ })
    expect(link.getAttribute('data-slot')).toBe('button')
    expect(link.getAttribute('type')).toBeNull()
    expect(classesOf(link)).toEqual(
      expect.arrayContaining([
        'button-size-md',
        'bg-(--button-main-background-color)',
        'col-span-full',
        'underline',
      ]),
    )
    expect(childSlotsOf(link)).toEqual(['button-start-item', 'button-end-item'])
  })
  it('keeps the slot a wrapped child names, so a composed root carries its own slot', () => {
    render(
      <Button asChild>
        <span data-slot="badge">New</span>
      </Button>,
    )
    expect(screen.getByText('New').getAttribute('data-slot')).toBe('badge')
  })
  it('keeps the role and selection of a tab it wraps with asChild, and paints the selection when stateful', () => {
    render(
      <Button asChild stateful tone="main">
        <button type="button" role="tab" aria-selected>
          Bids
        </button>
      </Button>,
    )
    const tab = screen.getByRole('tab', { name: 'Bids', selected: true })
    expect(classesOf(tab)).toContain('aria-selected:bg-(--button-main-background-color--hover)')
  })
  it('lets a class the caller passes replace its own of the same group', () => {
    render(<Button className="px-8">Bid</Button>)
    const classes = classesOf(screen.getByRole('button'))
    expect(classes).toContain('px-8')
    expect(classes).not.toContain('px-(--button-px)')
  })
  it('lets a class on the child of asChild replace its own of the same group, as a className prop does', () => {
    render(
      <Button asChild>
        <a href="#lot-12" className="px-8">
          Lot 12
        </a>
      </Button>,
    )
    const classes = classesOf(screen.getByRole('link', { name: 'Lot 12' }))
    expect(classes).toContain('px-8')
    expect(classes).not.toContain('px-(--button-px)')
  })
  it('passes the remaining button props through to the root', () => {
    render(
      <Button name="intent" value="bid" aria-describedby="hint">
        Bid
      </Button>,
    )
    const button = screen.getByRole('button')
    expect(button.getAttribute('name')).toBe('intent')
    expect(button.getAttribute('value')).toBe('bid')
    expect(button.getAttribute('aria-describedby')).toBe('hint')
  })
  it('hands its ref to the button root as a plain prop', () => {
    const ref = createRef<HTMLButtonElement>()
    render(<Button ref={ref}>Bid</Button>)
    expect(ref.current).toBe(screen.getByRole('button'))
  })
})
