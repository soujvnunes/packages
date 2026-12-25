import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { type Size, Sized } from './Sized'
const meta = { title: 'Foundations/Sizing' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
const SIZES = ['small', 'medium', 'large'] as const satisfies readonly Size[]
const BASE_48: React.CSSProperties & Record<'--structure-height-base', string> = {
  '--structure-height-base': '3rem',
}
const HEIGHTS = {
  default: { small: 24, medium: 40, large: 64 },
  base48: { small: 28, medium: 48, large: 76 },
}
const pixels = (value: number) => `${value}px`
const SizeRow = ({ base }: { base: keyof typeof HEIGHTS }) => (
  <div className="flex flex-wrap items-end gap-16" style={base === 'base48' ? BASE_48 : undefined}>
    {SIZES.map((size) => (
      <Sized data-testid={`${base}-${size}`} key={size} size={size}>
        {size}
      </Sized>
    ))}
  </div>
)
export const StructureSizes: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="flex flex-col gap-24 p-16">
      <SizeRow base="default" />
      <SizeRow base="base48" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const [base, heights] of Object.entries(HEIGHTS)) {
      for (const [size, height] of Object.entries(heights)) {
        await expect(getComputedStyle(canvas.getByTestId(`${base}-${size}`)).height).toBe(
          pixels(height),
        )
      }
    }
  },
}
