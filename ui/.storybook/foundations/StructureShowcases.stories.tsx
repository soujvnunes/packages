import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Icon, type IconNode } from '../../Icon'
import { Palette } from '../../Palette'
import { STRUCTURE_SIZES, Structure, type StructureSize } from '../../Structure'
import { Typography } from '../../Typography'
import { NestedStructures } from './NestedStructures'
import { SmallChip } from './SmallChip'
import { STRUCTURE_HEIGHTS } from './structureHeights'
import { TextButton } from './TextButton'
const DOT: IconNode = [['circle', { cx: '12', cy: '12', r: '8', key: 'dot' }]]
const MENU: IconNode = [['path', { d: 'M4 6h16M4 12h16M4 18h16', key: 'menu' }]]
const SEARCH: IconNode = [
  ['circle', { cx: '11', cy: '11', r: '7', key: 'lens' }],
  ['path', { d: 'm20 20-4-4', key: 'handle' }],
]
const BUTTONS = {
  sm: { label: 'Follow', type: ['12px', '16px', '500', 'none'] },
  md: { label: 'Place a bid', type: ['12px', '16px', '600', 'uppercase'] },
  lg: { label: 'See the lot', type: ['16px', '20px', '600', 'none'] },
} as const satisfies Record<StructureSize, { label: string; type: readonly string[] }>
const ROW = [
  { label: 'Bid', variant: 'filled' },
  { label: 'Watch', variant: 'outlined' },
  { label: 'Skip', variant: 'flattened' },
] as const
const TRANSPARENT = 'rgba(0, 0, 0, 0)'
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
const openMenu = fn()
const meta = { title: 'Foundations/Structure' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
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
export const Button: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="flex flex-col gap-24">
      <section aria-label="The three sizes" className="flex flex-wrap items-center gap-8">
        {STRUCTURE_SIZES.map((size) => (
          <TextButton key={size} size={size} variant="filled">
            {BUTTONS[size].label}
          </TextButton>
        ))}
      </section>
      <section aria-label="With an icon, and an icon alone" className="flex flex-wrap gap-8">
        <TextButton variant="tinted" leftSlot={<Icon iconNode={SEARCH} />}>
          Search
        </TextButton>
        <Palette asChild responsive color="main" variant="tinted">
          <Structure shape="square" size="md" aria-label="Open the menu">
            <Icon iconNode={MENU} />
          </Structure>
        </Palette>
      </section>
      <section aria-label="The three of one row" className="flex flex-wrap gap-8">
        {ROW.map(({ label, variant }) => (
          <TextButton key={label} variant={variant}>
            {label}
          </TextButton>
        ))}
      </section>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const styleOf = (name: string) => getComputedStyle(canvas.getByRole('button', { name }))
    for (const size of STRUCTURE_SIZES) {
      const { label, type } = BUTTONS[size]
      const { fontSize, lineHeight, fontWeight, textTransform } = getComputedStyle(
        canvas.getByText(label),
      )
      await expect(styleOf(label).height).toBe(`${STRUCTURE_HEIGHTS.default[size]}px`)
      await expect([fontSize, lineHeight, fontWeight, textTransform]).toEqual(type)
    }
    const { width, height } = styleOf('Open the menu')
    await expect([width, height]).toEqual(['40px', '40px'])
    const icon = canvas.getByRole('button', { name: 'Search' }).querySelector('svg')
    if (!icon) throw new Error('The button has no icon in its left slot.')
    await expect(getComputedStyle(icon).height).toBe('20px')
    const [action, alternative, dismissal] = ROW.map(({ label }) => styleOf(label))
    await expect(action?.backgroundColor).not.toBe(TRANSPARENT)
    await expect(alternative?.backgroundColor).toBe(TRANSPARENT)
    await expect(alternative?.boxShadow).not.toBe(dismissal?.boxShadow)
    await expect(dismissal?.backgroundColor).toBe(TRANSPARENT)
  },
}
export const Chip: Story = {
  tags: ['!dev'],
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
  tags: ['!dev'],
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
  tags: ['!dev'],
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
  tags: ['!dev'],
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
