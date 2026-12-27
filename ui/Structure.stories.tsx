import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { NestedStructures } from './.storybook/foundations/NestedStructures'
import { Icon, type IconNode } from './Icon'
import { Palette } from './Palette'
import { STRUCTURE_ALIGNS, STRUCTURE_SHAPES, STRUCTURE_SIZES, Structure } from './Structure'
import { Typography } from './Typography'
const PLUS: IconNode = [['path', { d: 'M12 5v14M5 12h14', key: 'plus' }]]
const DOT: IconNode = [['circle', { cx: '12', cy: '12', r: '8', key: 'dot' }]]
const MENU: IconNode = [['path', { d: 'M4 6h16M4 12h16M4 18h16', key: 'menu' }]]
const SEARCH: IconNode = [
  ['circle', { cx: '11', cy: '11', r: '7', key: 'lens' }],
  ['path', { d: 'm20 20-4-4', key: 'handle' }],
]
const HEIGHTS = { sm: 24, md: 40, lg: 64 } as const
const RADII = { sm: 12, md: 20, lg: 32 } as const
const STANDARD_RADII = { sm: 11, md: 16, lg: 21 } as const
const FONT_SIZES = { sm: 12, md: 12, lg: 16 } as const
const UNSIZED = ['16px', '0px', '0px', 'normal'] as const
const NESTED_VALUES = {
  'in-lg': ['40px', '0px', '20px', '8px'],
  'two-in-lg': ['24px', '0px', '12px', '4px'],
  'in-md': ['24px', '0px', '12px', '4px'],
  'given-in-lg': ['24px', '0px', '16px', '4px'],
  'given-through-as-child': ['40px', '0px', '20px', '8px'],
  'in-standard-lg': ['40px', '20px', '5px', '8px'],
  'slot-of-standard-lg': ['40px', '20px', '5px', '8px'],
  'in-standard-md': ['24px', '12px', '4px', '4px'],
  'in-sm': UNSIZED,
  'under-plain': UNSIZED,
  alone: UNSIZED,
} as const
const pixels = (value: number) => `${value}px`
const openMenu = fn()
type StructureMeta = Meta<typeof Structure>
const meta = {
  title: 'Components/Structure',
  component: Structure,
  argTypes: {
    shape: { control: 'select', options: STRUCTURE_SHAPES },
    size: { control: 'select', options: STRUCTURE_SIZES },
    align: { control: 'select', options: STRUCTURE_ALIGNS },
  },
} satisfies StructureMeta
export default meta
type Story = StoryObj<typeof meta>
const Label = ({ children }: { children: React.ReactNode }) => (
  <Typography asChild>
    <span>{children}</span>
  </Typography>
)
const SmallChip = ({
  size = 'sm',
  leftSlot,
  children,
}: Pick<React.ComponentProps<typeof Structure>, 'children' | 'leftSlot' | 'size'>) => (
  <Structure asChild shape="wide" size={size} leftSlot={leftSlot}>
    <Palette asChild color="accent" variant="tinted">
      <Typography asChild variant="label">
        <span>{children}</span>
      </Typography>
    </Palette>
  </Structure>
)
const SLOTS = {
  'no slot': {},
  'left slot': { leftSlot: <Icon iconNode={PLUS} /> },
  'right slot': { rightSlot: <SmallChip>New</SmallChip> },
  'two slots': {
    leftSlot: <Icon iconNode={PLUS} />,
    rightSlot: <SmallChip size={null}>New</SmallChip>,
  },
}
const TextInput = ({
  leftSlot,
  rightSlot,
  ...props
}: React.ComponentProps<'input'> &
  Pick<React.ComponentProps<typeof Structure>, 'leftSlot' | 'rightSlot'>) => (
  <Structure asChild shape="wide" size="md" leftSlot={leftSlot} rightSlot={rightSlot}>
    <Palette asChild responsive color="main" variant="outlined">
      <label className="w-full max-w-304 cursor-text has-[:disabled]:pointer-events-none has-[:disabled]:opacity-40 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-main-60">
        <input className="w-full min-w-0 text-body outline-none" {...props} />
      </label>
    </Palette>
  </Structure>
)
const BarAction = ({
  iconNode,
  ...props
}: React.ComponentProps<typeof Structure> & { iconNode: IconNode }) => (
  <Palette asChild responsive color="main" variant="flattened">
    <Structure {...props} shape="square" size="md">
      <Icon iconNode={iconNode} />
    </Structure>
  </Palette>
)
export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-32">
      {STRUCTURE_SIZES.map((size) => (
        <section key={size} aria-label={size} className="flex flex-wrap items-start gap-16">
          <Palette asChild responsive color="main" variant="tinted">
            <Structure shape="square" size={size} aria-label={`square, ${size}`}>
              <Icon iconNode={PLUS} />
            </Structure>
          </Palette>
          <Palette asChild responsive color="main" variant="tinted">
            <Structure shape="wide" size={size}>
              <Label>wide, {size}</Label>
            </Structure>
          </Palette>
          <Palette asChild responsive color="main" variant="tinted">
            <Structure shape="standard" size={size} leftSlot={<Icon iconNode={DOT} />}>
              <Label>standard, {size}</Label>
            </Structure>
          </Palette>
        </section>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const size of STRUCTURE_SIZES) {
      const square = getComputedStyle(canvas.getByRole('button', { name: `square, ${size}` }))
      const wide = getComputedStyle(canvas.getByRole('button', { name: `wide, ${size}` }))
      const standard = getComputedStyle(canvas.getByRole('button', { name: `standard, ${size}` }))
      await expect(square.height).toBe(pixels(HEIGHTS[size]))
      await expect(square.width).toBe(square.height)
      await expect(wide.height).toBe(pixels(HEIGHTS[size]))
      await expect(wide.paddingLeft).toBe(pixels(HEIGHTS[size] / 2))
      for (const { borderTopLeftRadius } of [square, wide]) {
        await expect(borderTopLeftRadius).toBe(pixels(RADII[size]))
      }
      await expect(standard.borderTopLeftRadius).toBe(pixels(STANDARD_RADII[size]))
      for (const shape of ['wide', 'standard']) {
        const label = getComputedStyle(canvas.getByText(`${shape}, ${size}`))
        await expect(label.fontSize).toBe(pixels(FONT_SIZES[size]))
      }
    }
  },
}
export const Align: Story = {
  render: () => (
    <div className="flex max-w-488 flex-col gap-32">
      {STRUCTURE_ALIGNS.map((align) => (
        <section key={align} aria-label={align} className="flex flex-col gap-12">
          {Object.entries(SLOTS).map(([filled, slots]) => (
            <Palette key={filled} asChild responsive color="main" variant="tinted">
              <Structure shape="wide" size="md" align={align} className="w-full" {...slots}>
                <Label>
                  {align}, {filled}
                </Label>
              </Structure>
            </Palette>
          ))}
          <Palette asChild color="main" variant="tinted">
            <Structure
              asChild
              shape="standard"
              size="md"
              align={align}
              className="w-full"
              leftSlot={<Icon iconNode={DOT} />}
              rightSlot={<SmallChip>New</SmallChip>}>
              <article>
                <Typography asChild variant="title">
                  <h2>Lot 12</h2>
                </Typography>
                <Typography variant="footnote">Fusca 1973, open until 20h</Typography>
              </article>
            </Structure>
          </Palette>
        </section>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const boxOf = (label: string) => canvas.getByText(label).getBoundingClientRect()
    const rowOf = (label: string) => {
      const row = canvas.getByText(label).closest('button')
      if (!row) throw new Error(`The label ${label} has no button around it.`)
      return row
    }
    await expect(boxOf('left, right slot').left).toBe(boxOf('left, no slot').left)
    await expect(boxOf('right, left slot').right).toBe(boxOf('right, no slot').right)
    for (const slot of Object.keys(SLOTS)) {
      const label = boxOf(`center, ${slot}`)
      const { left, right } = rowOf(`center, ${slot}`).getBoundingClientRect()
      await expect(Math.abs(label.left - left - (right - label.right))).toBeLessThan(1)
    }
    for (const align of STRUCTURE_ALIGNS) {
      const row = rowOf(`${align}, two slots`)
      const { left, right } = row.getBoundingClientRect()
      const icon = row.querySelector('svg')
      const chips = within(row).getAllByText('New')
      const [chip] = chips.filter((element) => !element.closest('[aria-hidden]'))
      if (!icon || !chip) throw new Error(`The row of ${align} has no item in one of its slots.`)
      await expect(icon.getBoundingClientRect().left - left).toBeCloseTo(10, 1)
      await expect(right - chip.getBoundingClientRect().right).toBeCloseTo(10, 1)
      for (const { offsetHeight, offsetWidth } of chips) {
        await expect([offsetHeight, offsetWidth]).toEqual([24, chip.offsetWidth])
      }
    }
  },
}
export const Chip: Story = {
  render: () => (
    <div className="flex flex-wrap gap-16">
      <SmallChip>New</SmallChip>
      <SmallChip leftSlot={<Icon iconNode={DOT} fill="currentColor" />}>Live</SmallChip>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const chip = getComputedStyle(within(canvasElement).getByText('New'))
    await expect(chip.height).toBe('24px')
    await expect(chip.borderTopLeftRadius).toBe('12px')
  },
}
export const Input: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-16">
      <TextInput aria-label="Plate" defaultValue="ABC1D23" />
      <TextInput
        aria-label="Search the lots"
        defaultValue="Fusca"
        leftSlot={<Icon iconNode={SEARCH} />}
        rightSlot={<SmallChip>Live</SmallChip>}
      />
      <TextInput aria-label="Disabled plate" defaultValue="ABC1D23" disabled />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByRole('textbox', { name: 'Search the lots' }).closest('label')
    if (!root) throw new Error('The input has no label around it.')
    await expect(getComputedStyle(root).height).toBe('40px')
    await expect(getComputedStyle(root).borderTopLeftRadius).toBe('20px')
    await expect(getComputedStyle(canvas.getByText('Live')).borderTopLeftRadius).toBe('12px')
    const [icon, chip] = [root.querySelector('svg'), canvas.getByText('Live')]
    if (!icon) throw new Error('The input has no icon in its left slot.')
    const { left, right } = root.getBoundingClientRect()
    await expect(icon.getBoundingClientRect().left - left).toBeCloseTo(10, 1)
    await expect(right - chip.getBoundingClientRect().right).toBeCloseTo(10, 1)
  },
}
export const Nested: Story = {
  render: () => <NestedStructures />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const [name, [height, padding, radius, gap]] of Object.entries(NESTED_VALUES)) {
      const nested = getComputedStyle(canvas.getByTestId(name))
      await expect(nested.height).toBe(height)
      await expect(nested.paddingLeft).toBe(padding)
      await expect(nested.borderTopLeftRadius).toBe(radius)
      await expect(nested.columnGap).toBe(gap)
    }
    for (const name of ['two-in-lg', 'in-md', 'given-in-lg']) {
      const icon = canvas.getByTestId(name).querySelector('svg')
      if (!icon) throw new Error(`The Structure ${name} has no icon.`)
      await expect(getComputedStyle(icon).height).toBe('12px')
    }
  },
}
export const Bar: Story = {
  render: () => (
    <Structure
      asChild
      shape="wide"
      size="lg"
      leftSlot={<BarAction iconNode={MENU} aria-label="Open the menu" onClick={openMenu} />}
      rightSlot={<BarAction iconNode={SEARCH} aria-label="Search the lots" />}>
      <Palette asChild color="main" variant="elevated">
        <div data-testid="bar" className="w-full">
          <Typography variant="title" className="min-w-0 truncate">
            Open lots
          </Typography>
        </div>
      </Palette>
    </Structure>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const bar = canvas.getByTestId('bar')
    const menu = canvas.getByRole('button', { name: 'Open the menu' })
    await expect(getComputedStyle(bar).height).toBe('64px')
    await expect(getComputedStyle(bar).borderTopLeftRadius).toBe('32px')
    await expect(getComputedStyle(menu).borderTopLeftRadius).toBe('20px')
    await expect(bar.scrollWidth).toBeLessThanOrEqual(bar.clientWidth)
    openMenu.mockClear()
    await userEvent.click(menu)
    await expect(openMenu).toHaveBeenCalledTimes(1)
    menu.blur()
  },
}
