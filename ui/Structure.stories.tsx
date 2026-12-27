import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { SmallChip } from './.storybook/foundations/SmallChip'
import { Icon, type IconNode } from './Icon'
import { Palette } from './Palette'
import { STRUCTURE_ALIGNS, STRUCTURE_SHAPES, STRUCTURE_SIZES, Structure } from './Structure'
import { Typography } from './Typography'
const PLUS: IconNode = [['path', { d: 'M12 5v14M5 12h14', key: 'plus' }]]
const DOT: IconNode = [['circle', { cx: '12', cy: '12', r: '8', key: 'dot' }]]
const HEIGHTS = { sm: 24, md: 40, lg: 64 } as const
const RADII = { sm: 12, md: 20, lg: 32 } as const
const STANDARD_RADII = { sm: 11, md: 16, lg: 21 } as const
const FONT_SIZES = { sm: 12, md: 12, lg: 16 } as const
const pixels = (value: number) => `${value}px`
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
const SLOTS = {
  'no slot': {},
  'left slot': { leftSlot: <Icon iconNode={PLUS} /> },
  'right slot': { rightSlot: <SmallChip>New</SmallChip> },
  'two slots': {
    leftSlot: <Icon iconNode={PLUS} />,
    rightSlot: <SmallChip size={null}>New</SmallChip>,
  },
}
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
