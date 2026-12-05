import type { Meta, StoryObj } from '@storybook/react-vite'
import { cva } from 'class-variance-authority'
import { expect, within } from 'storybook/test'
import { cn } from '../../cn'
const meta = { title: 'Foundations/Utilities' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
const SIZES = ['sm', 'md', 'lg'] as const
type Size = (typeof SIZES)[number]
const SIZE_UTILITIES = {
  sm: 'button-size-sm',
  md: 'button-size-md',
  lg: 'button-size-lg',
} satisfies Record<Size, string>
const sizedVariants = cva(
  'flex h-(--button-height) items-center rounded-(--button-radius) bg-main-20 px-(--button-px)',
  { variants: { size: SIZE_UTILITIES } },
)
const BASE_48: React.CSSProperties & Record<'--button-base', string> = { '--button-base': '3rem' }
const HEIGHTS = { default: { sm: 24, md: 40, lg: 64 }, base48: { sm: 28, md: 48, lg: 76 } }
const RADII = { inLg: 16, inField: 16, underFieldChild: 12, inCard: 12, inBar: 20 }
const pixels = (value: number) => `${value}px`
const styleOf = (canvasElement: HTMLElement, testId: string) =>
  getComputedStyle(within(canvasElement).getByTestId(testId))
const Sized = ({ size, className, ...props }: React.ComponentProps<'div'> & { size: Size }) => (
  <div className={cn(sizedVariants({ size }), className)} {...props} />
)
const SizeRow = ({ base }: { base: keyof typeof HEIGHTS }) => (
  <div className="flex items-end gap-16" style={base === 'base48' ? BASE_48 : undefined}>
    {SIZES.map((size) => (
      <Sized data-testid={`${base}-${size}`} key={size} size={size}>
        {size}
      </Sized>
    ))}
  </div>
)
export const ButtonSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-24 p-16">
      <SizeRow base="default" />
      <SizeRow base="base48" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const [base, heights] of Object.entries(HEIGHTS)) {
      for (const [size, height] of Object.entries(heights)) {
        await expect(styleOf(canvasElement, `${base}-${size}`).height).toBe(pixels(height))
      }
    }
  },
}
export const NestedRadius: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-16 p-16">
      <Sized size="lg">
        <Sized data-testid="inLg" size="sm">
          sm in lg
        </Sized>
      </Sized>
      <div className="field-parent flex h-64 items-center rounded-32 bg-neutral-10 px-32">
        <Sized data-testid="inField" size="sm">
          sm in a field
        </Sized>
      </div>
      <div className="field-parent flex h-64 items-center rounded-32 bg-neutral-10 px-32">
        <div className="flex">
          <Sized data-testid="underFieldChild" size="sm">
            sm two levels down
          </Sized>
        </div>
      </div>
      <div className="card-parent flex rounded-24 bg-surface p-12">
        <Sized data-testid="inCard" size="sm">
          sm in a card
        </Sized>
      </div>
      <div className="bar-parent flex h-64 items-center bg-neutral-10 px-32">
        <Sized data-testid="inBar" size="md">
          md in a bar
        </Sized>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const [testId, radius] of Object.entries(RADII)) {
      await expect(styleOf(canvasElement, testId).borderTopLeftRadius).toBe(pixels(radius))
    }
  },
}
