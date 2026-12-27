import { createRef } from 'react'
import { Slot, Slottable } from '@radix-ui/react-slot'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Icon, type IconNode } from './Icon'
import { Palette } from './Palette'
import { STRUCTURE_ALIGNS, STRUCTURE_SHAPES, STRUCTURE_SIZES, Structure } from './Structure'
import { Typography } from './Typography'
const PLUS: IconNode = [['path', { d: 'M12 5v14M5 12h14', key: 'plus' }]]
const SHAPE_CLASSES = {
  square: [
    'inline-flex',
    'items-center',
    'justify-center',
    'shrink-0',
    'size-(--structure-height)',
    'rounded-(--structure-radius)',
  ],
  wide: [
    'inline-flex',
    'items-center',
    'min-h-(--structure-height)',
    'px-(--structure-px)',
    'rounded-(--structure-radius)',
  ],
  standard: [
    'inline-flex',
    'flex-col',
    'items-start',
    'text-start',
    'p-(--structure-p)',
    'rounded-(--structure-standard-radius)',
  ],
} as const
const PUBLISHERS = {
  square: 'structure-parent',
  wide: 'structure-parent',
  standard: 'standard-parent',
} as const
const CELLS = STRUCTURE_SHAPES.flatMap((shape) => STRUCTURE_SIZES.map((size) => [shape, size] as const))
const classesOf = (element: Element | null) => element?.getAttribute('class')?.split(' ') ?? []
const rootOf = (container: HTMLElement) => {
  const root = container.firstElementChild
  if (!root) throw new Error('The structure root is missing.')
  return root
}
const childSlotsOf = (root: Element) =>
  [...root.children].map((child) => child.getAttribute('data-slot'))
type NavProps = Omit<React.ComponentProps<'a'>, 'children'> & {
  children: (state: { isActive: boolean }) => React.ReactNode
}
const Nav = ({ children, ...rest }: NavProps) => <a {...rest}>{children({ isActive: true })}</a>
const SlotNav = ({ children, ...rest }: NavProps) => (
  <Slot {...rest}>{children({ isActive: true })}</Slot>
)
const IconNav = ({ children, ...rest }: NavProps) => (
  <Slot {...rest}>
    <Slottable>{children({ isActive: true })}</Slottable>
    <i>ICON</i>
  </Slot>
)
type FieldProps = Omit<React.ComponentProps<'label'>, 'children'> & { children: () => React.ReactNode }
const Field = ({ children, ...rest }: FieldProps) => <label {...rest}>{children()}</label>
afterEach(cleanup)
describe('Structure', () => {
  it('sets no class with no prop, nor with every prop null or undefined', () => {
    const { container, rerender } = render(<Structure>Bid</Structure>)
    expect(rootOf(container).hasAttribute('class')).toBe(false)
    rerender(
      <Structure shape={null} size={null} align={null} leftSlot={null} rightSlot={null}>
        Bid
      </Structure>,
    )
    expect(rootOf(container).hasAttribute('class')).toBe(false)
    rerender(
      <Structure shape={undefined} size={undefined} align={undefined}>
        Bid
      </Structure>,
    )
    expect(rootOf(container).hasAttribute('class')).toBe(false)
  })
  it.each(STRUCTURE_ALIGNS)('sets no class for the align %s with no shape to align in', (align) => {
    const { container } = render(<Structure align={align}>Bid</Structure>)
    expect(rootOf(container).hasAttribute('class')).toBe(false)
  })
  it.each(STRUCTURE_SIZES)(
    'applies the theme utility of the %s size alone when it has no shape',
    (size) => {
      const { container } = render(<Structure size={size}>Bid</Structure>)
      expect(classesOf(rootOf(container))).toEqual([`structure-size-${size}`])
    },
  )
  it.each(STRUCTURE_SHAPES.flatMap((shape) => [undefined, null].map((size) => [shape, size] as const)))(
    'reads the values of the nested utility for the %s shape with the size %s, so it takes the step below its parent',
    (shape, size) => {
      const { container } = render(
        <Structure shape={shape} size={size}>
          Bid
        </Structure>,
      )
      expect([...classesOf(rootOf(container))].sort()).toEqual(
        [
          ...SHAPE_CLASSES[shape],
          PUBLISHERS[shape],
          'structure-nested',
          'gap-(--structure-gap)',
        ].sort(),
      )
    },
  )
  it('pads the sides of a wide Structure with no size as one given a size does, around its slots', () => {
    const paddingsOf = (props: React.ComponentProps<typeof Structure>) => {
      const { container } = render(
        <Structure shape="wide" {...props}>
          Bid
        </Structure>,
      )
      const paddings = classesOf(rootOf(container)).filter((name) => /^p[xse]-/.test(name))
      cleanup()
      return paddings
    }
    for (const slots of [
      { leftSlot: 'A' },
      { rightSlot: 'B' },
      { leftSlot: 'A', align: 'center' },
    ] as const) {
      expect(paddingsOf(slots)).toEqual(paddingsOf({ ...slots, size: 'md' }))
    }
  })
  it.each(CELLS)(
    'draws the %s shape at the %s size from the theme utility of that size',
    (shape, size) => {
      const { container } = render(
        <Structure shape={shape} size={size}>
          Bid
        </Structure>,
      )
      const classes = classesOf(rootOf(container))
      expect([...classes].sort()).toEqual(
        [
          ...SHAPE_CLASSES[shape],
          PUBLISHERS[shape],
          `structure-size-${size}`,
          'gap-(--structure-gap)',
        ].sort(),
      )
    },
  )
  it('pads a side of the wide shape by the quarter of its height once a slot is filled', () => {
    const { container } = render(
      <Structure shape="wide" size="md" leftSlot="A">
        Bid
      </Structure>,
    )
    const classes = classesOf(rootOf(container))
    expect(classes).toContain('px-(--structure-slot-px)')
    expect(classes).not.toContain('px-(--structure-px)')
  })
  it.each([undefined, null, 'left', 'right'] as const)(
    'gives an empty side no room and the padding of a side with no slot with the align %s',
    (align) => {
      const emptySideOf = (slot: 'leftSlot' | 'rightSlot') => {
        const { container } = render(
          <Structure shape="wide" size="md" align={align} {...{ [slot]: <Icon iconNode={PLUS} /> }}>
            Bid
          </Structure>,
        )
        const root = rootOf(container)
        const empty = root.querySelector('[aria-hidden][data-slot$="-slot"]')
        const paddings = classesOf(root).filter((name) => /^p[xse]-/.test(name))
        cleanup()
        return [
          empty?.getAttribute('data-slot'),
          classesOf(empty),
          empty?.childNodes.length,
          paddings.sort(),
        ]
      }
      expect(emptySideOf('leftSlot')).toEqual([
        'right-slot',
        ['hidden'],
        0,
        ['pe-(--structure-px)', 'px-(--structure-slot-px)'],
      ])
      expect(emptySideOf('rightSlot')).toEqual([
        'left-slot',
        ['hidden'],
        0,
        ['ps-(--structure-px)', 'px-(--structure-slot-px)'],
      ])
    },
  )
  it.each([
    ['center', 'A', undefined],
    ['center', undefined, 'B'],
    ['left', 'A', 'B'],
    ['right', 'A', 'B'],
  ] as const)(
    'pads both sides by the quarter with the align %s and the slots %s and %s',
    (align, leftSlot, rightSlot) => {
      const { container } = render(
        <Structure shape="wide" size="md" align={align} leftSlot={leftSlot} rightSlot={rightSlot}>
          Bid
        </Structure>,
      )
      expect(classesOf(rootOf(container)).filter((name) => /^p[xse]-/.test(name))).toEqual([
        'px-(--structure-slot-px)',
      ])
    },
  )
  it('lets a padding the caller passes replace the one of an empty side too', () => {
    const { container } = render(
      <Structure shape="wide" size="md" leftSlot="A" className="px-8">
        Bid
      </Structure>,
    )
    expect(classesOf(rootOf(container)).filter((name) => /^p[xse]-/.test(name))).toEqual(['px-8'])
  })
  it.each([
    ['left', 'justify-start'],
    ['center', 'justify-center'],
    ['right', 'justify-end'],
  ] as const)('places the content of a wide Structure with no slot at the %s', (align, name) => {
    const { container } = render(
      <Structure shape="wide" size="md" align={align}>
        Bid
      </Structure>,
    )
    expect(classesOf(rootOf(container)).filter((entry) => entry.startsWith('justify-'))).toEqual([name])
  })
  it.each([
    [undefined, ['*:last:ms-auto']],
    ['left', ['*:last:ms-auto']],
    ['center', ['*:first:me-auto', '*:last:ms-auto']],
    ['right', ['*:first:me-auto', '*:last:ms-0']],
  ] as const)(
    'keeps the slots at the edges and the content between them with the align %s, and absent reads left',
    (align, expected) => {
      const { container } = render(
        <Structure shape="wide" size="md" align={align} leftSlot="A" rightSlot="B">
          Bid
        </Structure>,
      )
      const margins = classesOf(rootOf(container)).filter((name) => /:m[se]-/.test(name))
      expect(margins.sort()).toEqual([...expected])
    },
  )
  it.each([
    ['center', ['items-center', 'text-center']],
    ['right', ['items-end', 'text-end']],
  ] as const)('sets the lines of a standard Structure at the %s', (align, expected) => {
    const { container } = render(
      <Structure shape="standard" size="md" align={align}>
        Bid
      </Structure>,
    )
    const classes = classesOf(rootOf(container))
    expect(classes).toEqual(expect.arrayContaining([...expected]))
    expect(classes).not.toContain('items-start')
    expect(classes).not.toContain('text-start')
  })
  it('paints nothing and sets no type, no pointer and no focus, since the other two parts do', () => {
    for (const [shape, size] of CELLS) {
      const { container } = render(
        <Structure shape={shape} size={size} leftSlot="A">
          Bid
        </Structure>,
      )
      expect(
        classesOf(rootOf(container)).filter((name) =>
          /^(bg-|border|text-(?!start$)|uppercase|cursor-|outline-)|(hover|focus|disabled):/.test(name),
        ),
      ).toEqual([])
      cleanup()
    }
  })
  it('renders the slots as direct children around the label, read by assistive technology', () => {
    render(
      <Structure
        shape="wide"
        size="md"
        leftSlot={<Icon iconNode={PLUS} aria-label="Add" />}
        rightSlot="km">
        Distance
      </Structure>,
    )
    const button = screen.getByRole('button', { name: /^Add\s*Distance\s*km$/ })
    expect(childSlotsOf(button)).toEqual(['icon', 'right-slot'])
    expect(button.lastElementChild?.getAttribute('aria-hidden')).toBeNull()
  })
  it('keeps an invisible twin of a lone slot on the empty side of a centred content, so it stays centred', () => {
    render(
      <Structure shape="wide" size="md" align="center" leftSlot={<Icon iconNode={PLUS} />}>
        Bid
      </Structure>,
    )
    const button = screen.getByRole('button', { name: 'Bid' })
    expect(childSlotsOf(button)).toEqual(['left-slot', 'right-slot'])
    expect([...button.children].map(childSlotsOf)).toEqual([['icon'], ['icon']])
    const twin = button.lastElementChild
    expect(twin?.getAttribute('aria-hidden')).toBe('true')
    expect(classesOf(twin)).toEqual(['invisible', 'slots-parent'])
    expect(twin?.firstElementChild?.tagName).toBe('svg')
  })
  it('sets the twin of a lone right slot after the content and draws it first, hidden from assistive technology', () => {
    render(
      <Structure shape="wide" size="md" align="center" rightSlot="km">
        <span data-slot="label">Distance</span>
      </Structure>,
    )
    const button = screen.getByRole('button', { name: /^Distance\s*km$/ })
    expect(childSlotsOf(button)).toEqual(['label', 'left-slot', 'right-slot'])
    const twin = button.children[1]
    expect(classesOf(twin ?? null).sort()).toEqual(['invisible', 'me-auto', 'order-first', 'shrink-0'])
    expect(twin?.getAttribute('aria-hidden')).toBe('true')
    expect(twin?.textContent).toBe('km')
    expect(classesOf(button).filter((name) => name.startsWith('*:first:'))).toEqual([])
  })
  it('hands the twin what the slot it copies receives, so an icon in either measures the same', () => {
    const icon = <Icon iconNode={PLUS} />
    const twinOf = (leftSlot: React.ReactNode) => {
      const { container } = render(
        <Structure shape="wide" size="md" align="center" leftSlot={leftSlot}>
          Bid
        </Structure>,
      )
      return classesOf(rootOf(container).querySelector('fieldset'))
    }
    expect(twinOf(icon)).toContain('slots-parent')
    expect(twinOf(<>{icon}</>)).not.toContain('slots-parent')
  })
  it('gives a label around an input to the input, so neither the twin of a button names it nor a press reaches the button', () => {
    const clear = vi.fn()
    const { container } = render(
      <Structure
        asChild
        shape="wide"
        size="md"
        align="center"
        rightSlot={
          <button type="button" onClick={clear}>
            Clear
          </button>
        }>
        <label>
          <input />
        </label>
      </Structure>,
    )
    const label = container.querySelector('label')
    if (!label) throw new Error('The label is missing.')
    expect(label.control).toBe(screen.getByRole('textbox'))
    fireEvent.click(label)
    expect(clear).not.toHaveBeenCalled()
    for (const button of container.querySelectorAll('button')) button.click()
    expect(clear).toHaveBeenCalledTimes(1)
  })
  it.each(['leftSlot', 'rightSlot'] as const)(
    'submits a field in the %s once, with the value the person picked',
    (slot) => {
      const currency = (
        <select name="currency" aria-label="Currency">
          <option>BRL</option>
          <option>USD</option>
        </select>
      )
      const { container } = render(
        <form>
          <Structure asChild shape="wide" size="md" align="center" {...{ [slot]: currency }}>
            <div>Bid</div>
          </Structure>
        </form>,
      )
      fireEvent.change(screen.getByRole('combobox', { name: 'Currency' }), { target: { value: 'USD' } })
      const form = container.querySelector('form')
      if (!form) throw new Error('The form is missing.')
      expect(new FormData(form).getAll('currency')).toEqual(['USD'])
    },
  )
  it('keeps the id and the ref of a slot on the visible one alone, so the twin puts no second id in the document', () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <Structure
        shape="wide"
        size="md"
        align="center"
        leftSlot={
          <span id="lot-unit" ref={ref}>
            km
          </span>
        }>
        Distance
      </Structure>,
    )
    expect(document.querySelectorAll('#lot-unit')).toHaveLength(1)
    expect(ref.current?.parentElement).toBe(screen.getByRole('button').firstElementChild)
  })
  it('gives each side of a centred content a hidden copy of the item of the other side, so both are as wide as the wider one', () => {
    render(
      <Structure
        shape="wide"
        size="md"
        align="center"
        leftSlot={<Icon iconNode={PLUS} />}
        rightSlot="km">
        <span data-slot="label">Distance</span>
      </Structure>,
    )
    const button = screen.getByRole('button', { name: /^Distance\s*km$/ })
    expect(childSlotsOf(button)).toEqual(['left-slot', 'label', 'left-slot', 'right-slot'])
    expect(childSlotsOf(button.children[0] ?? button)).toEqual(['icon'])
    expect(classesOf(button)).toEqual(
      expect.arrayContaining(['relative', 'justify-start', '*:first:absolute']),
    )
    const [leftTwin, rightTwin] = button.querySelectorAll('.invisible')
    if (!leftTwin || !rightTwin) throw new Error('A side has no copy of the other one.')
    expect(leftTwin.parentElement).toBe(button)
    expect(childSlotsOf(leftTwin)).toEqual(['icon', 'right-slot'])
    expect(rightTwin.parentElement).toBe(button.lastElementChild)
    expect(childSlotsOf(rightTwin)).toEqual(['icon'])
    for (const twin of [leftTwin, rightTwin]) {
      expect(twin.getAttribute('aria-hidden')).toBe('true')
      expect(twin.hasAttribute('disabled')).toBe(true)
      expect(classesOf(twin)).toEqual(
        expect.arrayContaining(['slots-parent', 'grid', '*:col-span-full', '*:row-start-1']),
      )
    }
  })
  it('keeps a centred content in the row when the component in the left slot renders nothing, since the wrapper alone leaves it', () => {
    const Idle = () => null
    render(
      <Structure shape="wide" size="md" align="center" leftSlot={<Idle />} rightSlot="km">
        <span data-slot="label">Distance</span>
      </Structure>,
    )
    const button = screen.getByRole('button', { name: /^Distance\s*km$/ })
    expect(classesOf(button)).toContain('*:first:absolute')
    expect(childSlotsOf(button)).toEqual(['left-slot', 'label', 'left-slot', 'right-slot'])
    expect(button.firstElementChild?.childNodes).toHaveLength(0)
  })
  it('gives a label around an input to the input with both slots filled, since every copy comes after the content', () => {
    const { container } = render(
      <Structure
        asChild
        shape="wide"
        size="md"
        align="center"
        leftSlot={<Icon iconNode={PLUS} />}
        rightSlot={<button type="button">Clear</button>}>
        <label>
          <input />
        </label>
      </Structure>,
    )
    expect(container.querySelector('label')?.control).toBe(screen.getByRole('textbox'))
  })
  it.each([
    ['leftSlot', 'rightSlot'],
    ['rightSlot', 'leftSlot'],
  ] as const)(
    'keeps the item of the %s of a centred content mounted when the %s appears or goes, so a field in it keeps its text',
    (slot, other) => {
      const rowWith = (node: React.ReactNode) => (
        <Structure
          asChild
          shape="wide"
          size="md"
          align="center"
          {...{ [slot]: <input aria-label="Plate" />, [other]: node }}>
          <div>Bid</div>
        </Structure>
      )
      const { rerender } = render(rowWith(null))
      const input = screen.getByRole<HTMLInputElement>('textbox')
      input.value = 'ABC1D23'
      for (const node of [<span key="clear">x</span>, null]) {
        rerender(rowWith(node))
        expect(screen.getByRole('textbox')).toBe(input)
        expect(input.value).toBe('ABC1D23')
      }
    },
  )
  it.each(['left', 'right', undefined] as const)(
    'keeps no copy of either slot with the align %s, whose content sits beside a side',
    (align) => {
      const { container } = render(
        <Structure shape="wide" size="md" align={align} leftSlot="A" rightSlot="B">
          Bid
        </Structure>,
      )
      expect(container.querySelectorAll('.invisible')).toHaveLength(0)
      expect(childSlotsOf(rootOf(container))).toEqual(['left-slot', 'right-slot'])
    },
  )
  it('keeps no twin in the square and standard shapes', () => {
    const { container, rerender } = render(
      <Structure
        shape="square"
        size="md"
        align="center"
        aria-label="Add"
        leftSlot={<Icon iconNode={PLUS} />}
      />,
    )
    expect(childSlotsOf(rootOf(container))).toEqual(['icon'])
    rerender(
      <Structure shape="standard" size="md" align="center" leftSlot="A">
        Bid
      </Structure>,
    )
    expect(container.querySelectorAll('.invisible')).toHaveLength(0)
  })
  it('sets the slots of the standard shape on a row of their own above the content, each at its side', () => {
    const { container, rerender } = render(
      <Structure shape="standard" size="md" leftSlot="A" rightSlot="B">
        <span>Bid</span>
      </Structure>,
    )
    const row = () => rootOf(container).firstElementChild
    expect(rootOf(container).children).toHaveLength(2)
    expect(row()?.getAttribute('data-slot')).toBe('slots')
    expect([...(row()?.children ?? [])].map((slot) => slot.textContent)).toEqual(['A', 'B'])
    expect(classesOf(row())).toEqual(expect.arrayContaining(['slots-parent', 'justify-between']))
    rerender(
      <Structure shape="standard" size="md" rightSlot="B">
        <span>Bid</span>
      </Structure>,
    )
    expect([...(row()?.children ?? [])].map((slot) => slot.getAttribute('data-slot'))).toEqual([
      'right-slot',
    ])
    expect(classesOf(row())).toContain('justify-end')
  })
  it.each([false, true, '', null, undefined])('draws no slot for %j, which renders nothing', (slot) => {
    const { container } = render(
      <Structure shape="wide" size="md" leftSlot={slot} rightSlot={slot}>
        Bid
      </Structure>,
    )
    expect(rootOf(container).children).toHaveLength(0)
    expect(classesOf(rootOf(container))).toContain('px-(--structure-px)')
  })
  it('renders a button whose type is button until it is given one, so it does not submit a form', () => {
    const { rerender } = render(<Structure>Bid</Structure>)
    expect(screen.getByRole('button').getAttribute('type')).toBe('button')
    rerender(<Structure type="submit">Bid</Structure>)
    expect(screen.getByRole('button').getAttribute('type')).toBe('submit')
  })
  it('lets no prop of its own reach the DOM, and passes the rest through', () => {
    render(
      <Structure
        shape="wide"
        size="lg"
        align="center"
        leftSlot="A"
        rightSlot="B"
        name="intent"
        aria-describedby="hint">
        Bid
      </Structure>,
    )
    expect(screen.getByRole('button').getAttributeNames().sort()).toEqual([
      'aria-describedby',
      'class',
      'data-slot',
      'name',
      'type',
    ])
  })
  it('carries data-slot structure, and a data-slot the caller passes wins', () => {
    const { rerender } = render(<Structure>Bid</Structure>)
    expect(screen.getByRole('button').getAttribute('data-slot')).toBe('structure')
    rerender(<Structure data-slot="lot-bid">Bid</Structure>)
    expect(screen.getByRole('button').getAttribute('data-slot')).toBe('lot-bid')
  })
  it('lets a class the caller or the child passes replace its own of the same group', () => {
    const { container, rerender } = render(
      <Structure shape="wide" size="md" className="flex px-8">
        Bid
      </Structure>,
    )
    expect(classesOf(rootOf(container))).toEqual(expect.arrayContaining(['flex', 'px-8']))
    expect(classesOf(rootOf(container))).not.toContain('inline-flex')
    expect(classesOf(rootOf(container))).not.toContain('px-(--structure-px)')
    rerender(
      <Structure asChild shape="wide" size="md">
        <a href="#lot-12" className="px-8">
          Lot 12
        </a>
      </Structure>,
    )
    expect(classesOf(rootOf(container))).toContain('px-8')
    expect(classesOf(rootOf(container))).not.toContain('px-(--structure-px)')
  })
  it('hands its ref to the button root as a plain prop', () => {
    const ref = createRef<HTMLButtonElement>()
    render(<Structure ref={ref}>Bid</Structure>)
    expect(ref.current).toBe(screen.getByRole('button'))
  })
})
describe('Structure with asChild', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })
  afterEach(() => {
    vi.restoreAllMocks()
  })
  it('shapes the child and sets the slots inside it, with no type of its own on it', () => {
    render(
      <Structure asChild shape="wide" size="md" leftSlot="A">
        <a href="#lot-12">Lot 12</a>
      </Structure>,
    )
    const link = screen.getByRole('link', { name: /^A\s*Lot 12$/ })
    expect(link.getAttribute('type')).toBeNull()
    expect(link.getAttribute('data-slot')).toBe('structure')
    expect(childSlotsOf(link)).toEqual(['left-slot', 'right-slot'])
    expect(classesOf(link)).toContain('structure-size-md')
    expect(console.error).not.toHaveBeenCalled()
  })
  it('sets the slots inside the innermost element when parts nest with asChild, whichever is outside', () => {
    const { rerender } = render(
      <Structure asChild shape="wide" size="sm" leftSlot="A" rightSlot="B">
        <Palette asChild color="main" variant="tinted">
          <Typography asChild variant="label">
            <a href="#lot-12" className="underline">
              Lot 12
            </a>
          </Typography>
        </Palette>
      </Structure>,
    )
    const composed = [
      'structure-size-sm',
      'bg-(--palette-main-darker)',
      'text-label',
      'uppercase',
      'underline',
    ]
    const link = () => screen.getByRole('link', { name: /^A\s*Lot 12\s*B$/ })
    expect(childSlotsOf(link())).toEqual(['left-slot', 'right-slot'])
    expect(classesOf(link())).toEqual(expect.arrayContaining(composed))
    rerender(
      <Typography asChild variant="label">
        <Palette asChild color="main" variant="tinted">
          <Structure asChild shape="wide" size="sm" leftSlot="A" rightSlot="B">
            <a href="#lot-12" className="underline">
              Lot 12
            </a>
          </Structure>
        </Palette>
      </Typography>,
    )
    expect(childSlotsOf(link())).toEqual(['left-slot', 'right-slot'])
    expect(classesOf(link())).toEqual(expect.arrayContaining(composed))
    expect(console.error).not.toHaveBeenCalled()
  })
  it.each(['leftSlot', 'rightSlot'] as const)(
    'keeps the content mounted when a %s appears or goes, so a field keeps its focus and its text',
    (slot) => {
      const fieldWith = (node: React.ReactNode) => (
        <Structure asChild shape="wide" size="md" {...{ [slot]: node }}>
          <Palette asChild color="main" variant="outlined">
            <label>
              <input aria-label="Plate" />
            </label>
          </Palette>
        </Structure>
      )
      const { rerender } = render(fieldWith(null))
      const input = screen.getByRole<HTMLInputElement>('textbox')
      input.focus()
      input.value = 'ABC1D23'
      for (const node of [<span key="clear">x</span>, null]) {
        rerender(fieldWith(node))
        expect(screen.getByRole('textbox')).toBe(input)
        expect(document.activeElement).toBe(input)
        expect(input.value).toBe('ABC1D23')
      }
      expect(console.error).not.toHaveBeenCalled()
    },
  )
  it.each(['leftSlot', 'rightSlot'] as const)(
    'keeps what a function child returns mounted when a %s appears or goes, so a field keeps its focus and its text',
    (slot) => {
      const fieldWith = (node: React.ReactNode) => (
        <Structure asChild shape="wide" size="md" {...{ [slot]: node }}>
          <Field>{() => <input aria-label="Plate" />}</Field>
        </Structure>
      )
      const { rerender } = render(fieldWith(null))
      const input = screen.getByRole<HTMLInputElement>('textbox')
      input.focus()
      input.value = 'ABC1D23'
      for (const node of [<span key="clear">x</span>, null]) {
        rerender(fieldWith(node))
        expect(screen.getByRole('textbox')).toBe(input)
        expect(document.activeElement).toBe(input)
        expect(input.value).toBe('ABC1D23')
      }
      expect(console.error).not.toHaveBeenCalled()
    },
  )
  it('shapes a child that takes no children, an input for instance, when both slots are empty', () => {
    render(
      <Structure asChild shape="wide" size="md">
        <input aria-label="Plate" />
      </Structure>,
    )
    expect(classesOf(screen.getByRole('textbox'))).toContain('structure-size-md')
    expect(console.error).not.toHaveBeenCalled()
  })
  it('leaves a function child to the element that calls it when both slots are empty, so a navigation link keeps its text', () => {
    render(
      <Structure asChild shape="wide" size="md">
        <Nav href="/bids">{({ isActive }) => (isActive ? 'Bids, current' : 'Bids')}</Nav>
      </Structure>,
    )
    const link = screen.getByRole('link', { name: 'Bids, current' })
    expect(classesOf(link)).toContain('structure-size-md')
    expect(console.error).not.toHaveBeenCalled()
  })
  it.each([
    ['a left slot', { leftSlot: 'A' }, /^A\s*Bids, current$/],
    ['a right slot', { rightSlot: 'B' }, /^Bids, current\s*B$/],
    ['both slots', { leftSlot: 'A', rightSlot: 'B' }, /^A\s*Bids, current\s*B$/],
  ] as const)(
    'draws %s around what a function child returns, so a navigation link keeps its text',
    (_, slots, name) => {
      render(
        <Structure asChild shape="wide" size="md" {...slots}>
          <Nav href="/bids">{({ isActive }) => (isActive ? 'Bids, current' : 'Bids')}</Nav>
        </Structure>,
      )
      expect(childSlotsOf(screen.getByRole('link', { name }))).toEqual(['left-slot', 'right-slot'])
      expect(console.error).not.toHaveBeenCalled()
    },
  )
  it.each([
    ['no slot', {}, 'Bids', []],
    ['a left slot', { leftSlot: 'A' }, /^A\s*Bids$/, ['left-slot', 'right-slot']],
  ] as const)(
    'shapes the element a function child returns when a component merges its props into it, with %s',
    (_, slots, name, childSlots) => {
      render(
        <Structure asChild shape="wide" size="md" {...slots}>
          <SlotNav>{() => <a href="/bids">Bids</a>}</SlotNav>
        </Structure>,
      )
      const link = screen.getByRole('link', { name })
      expect(classesOf(link)).toContain('structure-size-md')
      expect(link.getAttribute('data-slot')).toBe('structure')
      expect(childSlotsOf(link)).toEqual(childSlots)
      expect(console.error).not.toHaveBeenCalled()
    },
  )
  it.each([
    ['no slot', {}, 'Bids', []],
    ['a left slot', { leftSlot: 'A' }, /^A\s*Bids$/, ['left-slot', 'right-slot']],
  ] as const)(
    'shapes the innermost element when a function child returns a part with asChild, with %s',
    (_, slots, name, childSlots) => {
      render(
        <Structure asChild shape="wide" size="md" {...slots}>
          <SlotNav>
            {() => (
              <Palette asChild color="main" variant="tinted">
                <a href="/bids">Bids</a>
              </Palette>
            )}
          </SlotNav>
        </Structure>,
      )
      const link = screen.getByRole('link', { name })
      expect(classesOf(link)).toEqual(
        expect.arrayContaining(['structure-size-md', 'bg-(--palette-main-darker)']),
      )
      expect(childSlotsOf(link)).toEqual(childSlots)
      expect(console.error).not.toHaveBeenCalled()
    },
  )
  it.each(['leftSlot', 'rightSlot'] as const)(
    'keeps the element a function child returns mounted when a component merges its props into it and a %s appears or goes',
    (slot) => {
      const fieldWith = (node: React.ReactNode) => (
        <Structure asChild shape="wide" size="md" {...{ [slot]: node }}>
          <SlotNav>
            {() => (
              <label>
                <input aria-label="Plate" />
              </label>
            )}
          </SlotNav>
        </Structure>
      )
      const { rerender } = render(fieldWith(null))
      const input = screen.getByRole('textbox')
      input.focus()
      for (const node of [<span key="clear">x</span>, null]) {
        rerender(fieldWith(node))
        expect(screen.getByRole('textbox')).toBe(input)
        expect(document.activeElement).toBe(input)
      }
      expect(console.error).not.toHaveBeenCalled()
    },
  )
  it('lets a class on the element a function child returns replace its own of the same group', () => {
    render(
      <Structure asChild shape="wide" size="md">
        <SlotNav>
          {() => (
            <a href="/bids" className="hidden px-8">
              Bids
            </a>
          )}
        </SlotNav>
      </Structure>,
    )
    const classes = classesOf(screen.getByText('Bids'))
    expect(classes).toEqual(expect.arrayContaining(['structure-size-md', 'hidden', 'px-8']))
    expect(classes).not.toContain('inline-flex')
    expect(classes).not.toContain('px-(--structure-px)')
    expect(console.error).not.toHaveBeenCalled()
  })
  it.each([
    ['no slot', {}, /^Bids\s*ICON$/, [null]],
    ['a left slot', { leftSlot: 'A' }, /^A\s*Bids\s*ICON$/, ['left-slot', null, 'right-slot']],
  ] as const)(
    'keeps what a component draws beside the result of its function child, an icon for instance, with %s',
    (_, slots, name, childSlots) => {
      render(
        <Structure asChild shape="wide" size="md" {...slots}>
          <IconNav>{() => <a href="/bids">Bids</a>}</IconNav>
        </Structure>,
      )
      const link = screen.getByRole('link', { name })
      expect(classesOf(link)).toContain('structure-size-md')
      expect(childSlotsOf(link)).toEqual(childSlots)
      expect(console.error).not.toHaveBeenCalled()
    },
  )
  it.each([
    ['no slot', {}],
    ['a left slot', { leftSlot: 'A' }],
  ] as const)(
    'draws nothing when a function child returns nothing to a component that merges its props into it, with %s',
    (_, slots) => {
      const { container } = render(
        <Structure asChild shape="wide" size="md" {...slots}>
          <SlotNav>{() => null}</SlotNav>
        </Structure>,
      )
      expect(container.childElementCount).toBe(0)
      expect(console.error).not.toHaveBeenCalled()
    },
  )
  it('hands its ref and the ref of the child to the one element', () => {
    const outer = createRef<HTMLButtonElement>()
    const inner = createRef<HTMLAnchorElement>()
    render(
      <Structure asChild ref={outer} shape="wide" size="md" leftSlot="A">
        <a href="#lot-12" ref={inner}>
          Lot 12
        </a>
      </Structure>,
    )
    expect(outer.current).toBe(screen.getByRole('link'))
    expect(inner.current).toBe(screen.getByRole('link'))
  })
  it('refuses a child that is no element by name, rather than dropping its slots', () => {
    expect(() =>
      render(
        <Structure asChild shape="wide" size="md" leftSlot="A">
          Lot 12
        </Structure>,
      ),
    ).toThrow(/^Structure failed to slot/)
  })
})
