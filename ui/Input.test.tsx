import { createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { BUTTON_TONES } from './Button'
import { Icon, type IconNode } from './Icon'
import { INPUT_SIZES, Input } from './Input'
const SEARCH: IconNode = [['circle', { cx: '11', cy: '11', r: '7', key: 'lens' }]]
const classesOf = (element: Element | null) => element?.getAttribute('class')?.split(' ') ?? []
const rootOf = (input: HTMLElement) => {
  const root = input.closest('[data-slot="input"]')
  if (!root) throw new Error('The input root is missing.')
  return root
}
const DISABLED_ROOT_CLASSES = [
  'has-[:disabled]:pointer-events-none',
  'has-[:disabled]:text-(--color-neutral-60)',
  'has-[:disabled]:border-(--color-neutral-40)',
]
afterEach(cleanup)
describe('Input', () => {
  it('renders a label with the input slot around a text field named by its aria-label', () => {
    render(<Input aria-label="Plate" />)
    const input = screen.getByRole('textbox', { name: 'Plate' })
    const root = rootOf(input)
    expect(root.tagName).toBe('LABEL')
    expect(input.parentElement).toBe(root)
    expect(input.getAttribute('data-slot')).toBe('input-control')
  })
  it('carries the Button classes of its md size on the label, so the Button values resolve on it', () => {
    render(<Input aria-label="Plate" />)
    expect(classesOf(rootOf(screen.getByRole('textbox')))).toEqual(
      expect.arrayContaining([
        'button-size-md',
        'min-h-(--button-height)',
        'rounded-(--button-radius)',
        'px-(--button-px)',
        'gap-(--button-gap)',
      ]),
    )
  })
  it.each(INPUT_SIZES)('forwards the %s size to the Button', (size) => {
    render(<Input aria-label="Plate" size={size} />)
    expect(classesOf(rootOf(screen.getByRole('textbox')))).toContain(`button-size-${size}`)
  })
  it('refuses the sm size at the type level, since a 24 high field cannot be typed in or touched', () => {
    // @ts-expect-error the Input takes the md and lg sizes alone
    render(<Input aria-label="Plate" size="sm" />)
    expect(INPUT_SIZES).toEqual(['md', 'lg'])
  })
  it('forwards the fullWidth kind to the Button', () => {
    render(<Input aria-label="Plate" kind="fullWidth" />)
    expect(classesOf(rootOf(screen.getByRole('textbox')))).toEqual(
      expect.arrayContaining(['flex', 'w-full']),
    )
  })
  it.each(BUTTON_TONES)('forwards the %s tone to the Button and keeps its own border', (tone) => {
    render(<Input aria-label="Plate" tone={tone} />)
    const classes = classesOf(rootOf(screen.getByRole('textbox')))
    expect(classes).toEqual(
      expect.arrayContaining([
        `bg-(--button-${tone}-background-color)`,
        `text-(--button-${tone}-text-color)`,
        'border-(--input-border-color)',
      ]),
    )
    expect(classes).not.toContain(`border-(--button-${tone}-border-color)`)
    expect(classes).not.toContain('text-(--input-text-color)')
  })
  it('draws its border from the input variables at rest and on hover, and its text from the input text colour with no tone', () => {
    render(<Input aria-label="Plate" />)
    const classes = classesOf(rootOf(screen.getByRole('textbox')))
    expect(classes).toEqual(
      expect.arrayContaining([
        'border-(--input-border-color)',
        'hover:border-(--input-border-color--hover)',
        'text-(--input-text-color)',
      ]),
    )
    expect(classes).not.toContain('border-transparent')
    expect(classes).not.toContain('text-(--button-text-color)')
  })
  it('drops the label case and tracking of the Button and takes a text cursor on its root', () => {
    render(<Input aria-label="Plate" />)
    const classes = classesOf(rootOf(screen.getByRole('textbox')))
    expect(classes).toEqual(expect.arrayContaining(['normal-case', 'tracking-normal', 'cursor-text']))
    expect(classes).not.toContain('uppercase')
    expect(classes).not.toContain('cursor-pointer')
  })
  it('sets the typed text at 16, the body variant, so iOS Safari never zooms into the field', () => {
    render(<Input aria-label="Plate" />)
    expect(classesOf(screen.getByRole('textbox'))).toEqual(
      expect.arrayContaining(['text-body', 'w-full', 'outline-none']),
    )
  })
  it('answers focus on the label root through the input inside it, since a label never matches :focus-visible', () => {
    render(<Input aria-label="Plate" />)
    expect(classesOf(rootOf(screen.getByRole('textbox')))).toEqual(
      expect.arrayContaining([
        'has-[:focus-visible]:outline-2',
        'has-[:focus-visible]:outline-offset-2',
      ]),
    )
  })
  it('reflects a disabled input on its root, through the input the root holds', () => {
    render(<Input aria-label="Plate" disabled />)
    const input = screen.getByRole('textbox')
    expect(input.matches(':disabled')).toBe(true)
    expect(classesOf(rootOf(input))).toEqual(expect.arrayContaining(DISABLED_ROOT_CLASSES))
    expect(rootOf(input).querySelector(':disabled')).toBe(input)
  })
  it.each(BUTTON_TONES)(
    'dims the text of a disabled %s Input to the 60 step of its role text, as a disabled Button of that tone does',
    (tone) => {
      render(<Input aria-label="Plate" tone={tone} disabled />)
      const classes = classesOf(rootOf(screen.getByRole('textbox')))
      expect(classes).toContain(`has-[:disabled]:text-(--color-${tone}-text-60)`)
      expect(classes).not.toContain('has-[:disabled]:text-(--color-neutral-60)')
    },
  )
  it('reflects a disabling fieldset on its root, since the input inside it matches :disabled too', () => {
    render(
      <fieldset disabled>
        <Input aria-label="Plate" />
      </fieldset>,
    )
    const input = screen.getByRole('textbox')
    expect(input.hasAttribute('disabled')).toBe(false)
    expect(input.matches(':disabled')).toBe(true)
    expect(classesOf(rootOf(input))).toEqual(expect.arrayContaining(DISABLED_ROOT_CLASSES))
    expect(rootOf(input).querySelector(':disabled')).toBe(input)
  })
  it('renders the items around the input, with a unit read by assistive technology', () => {
    render(
      <Input
        aria-label="Distance"
        startItem={<Icon iconNode={SEARCH} size="control" />}
        endItem="km"
      />,
    )
    const input = screen.getByRole('textbox')
    const root = rootOf(input)
    expect([...root.children].map((child) => child.getAttribute('data-slot'))).toEqual([
      'icon',
      'input-control',
      'button-end-item',
    ])
    const unit = root.lastElementChild
    expect(unit?.textContent).toBe('km')
    expect(unit?.getAttribute('aria-hidden')).toBeNull()
    expect(classesOf(root)).toContain('px-(--button-item-px)')
  })
  it('keeps an invisible twin of a lone item, as the Button does', () => {
    render(<Input aria-label="Distance" endItem="km" />)
    const twin = rootOf(screen.getByRole('textbox')).firstElementChild
    expect(twin?.getAttribute('aria-hidden')).toBe('true')
    expect(classesOf(twin)).toContain('invisible')
  })
  it('lets no variant key reach the label or the input', () => {
    render(<Input aria-label="Plate" size="lg" kind="fullWidth" tone="main" stateful startItem="A" />)
    const input = screen.getByRole('textbox')
    expect(rootOf(input).getAttributeNames().sort()).toEqual(['class', 'data-slot'])
    expect(input.getAttributeNames().sort()).toEqual(['aria-label', 'class', 'data-slot'])
  })
  it('passes every other prop to the input and merges each class of its className object into its element', () => {
    render(
      <Input
        aria-label="Plate"
        name="plate"
        placeholder="ABC1D23"
        className={{ root: 'col-span-full', input: 'text-legend' }}
      />,
    )
    const input = screen.getByRole('textbox')
    expect(input.getAttribute('name')).toBe('plate')
    expect(input.getAttribute('placeholder')).toBe('ABC1D23')
    expect(classesOf(rootOf(input))).toContain('col-span-full')
    expect(classesOf(input)).toContain('text-legend')
    expect(classesOf(input)).not.toContain('text-body')
  })
  it('refuses children at the type level, so nothing a caller passes is dropped in silence', () => {
    // @ts-expect-error the Input renders its own input and takes no children
    const element = <Input aria-label="Plate">ignored</Input>
    expect(element.props).toHaveProperty('children', 'ignored')
  })
  it('hands its ref to the input as a plain prop', () => {
    const ref = createRef<HTMLInputElement>()
    render(<Input aria-label="Plate" ref={ref} />)
    expect(ref.current).toBe(screen.getByRole('textbox'))
  })
})
