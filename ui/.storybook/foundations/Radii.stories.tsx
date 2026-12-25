import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Palette } from '../../Palette'
import { Structure } from '../../Structure'
type BaseStyle = React.CSSProperties &
  Record<'--structure-height-base' | '--structure-radius-base', string>
const BASE_48: BaseStyle = { '--structure-height-base': '3rem', '--structure-radius-base': '1.5rem' }
const BASES = { default: undefined, base48: BASE_48 } satisfies Record<string, BaseStyle | undefined>
type Base = keyof typeof BASES
const RADII = {
  default: {
    'small-in-medium': '12px',
    'medium-in-large': '20px',
    'small-in-standard': '8px',
    'medium-in-standard': '16px',
    'small-in-standard-slot': '8px',
    'medium-two-levels-down': '20px',
  },
  base48: {
    'small-in-medium': '14px',
    'medium-in-large': '26px',
    'small-in-standard': '12px',
    'medium-in-standard': '24px',
    'small-in-standard-slot': '12px',
    'medium-two-levels-down': '24px',
  },
} satisfies Record<Base, Record<string, `${number}px`>>
const meta = { title: 'Foundations/Radii' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
type PartProps = Pick<
  React.ComponentProps<typeof Structure>,
  'shape' | 'size' | 'leftSlot' | 'children'
> & { 'data-testid'?: string }
const Outer = ({ children, ...props }: PartProps) => (
  <Palette asChild color="main" variant="elevated">
    <Structure asChild {...props}>
      <div>{children}</div>
    </Structure>
  </Palette>
)
const Inner = ({ children, ...props }: PartProps) => (
  <Palette asChild color="main" variant="filled">
    <Structure asChild shape="wide" {...props}>
      <span className="text-label uppercase">{children}</span>
    </Structure>
  </Palette>
)
const Cases = ({ base }: { base: Base }) => (
  <section
    aria-label={`Nested radius, ${base}`}
    className="flex flex-wrap items-start gap-16"
    style={BASES[base]}>
    <Outer shape="wide" size="medium">
      <Inner size="small" data-testid={`${base}-small-in-medium`}>
        small in medium
      </Inner>
    </Outer>
    <Outer shape="wide" size="large">
      <Inner size="medium" data-testid={`${base}-medium-in-large`}>
        medium in large
      </Inner>
    </Outer>
    <Outer
      shape="standard"
      size="medium"
      leftSlot={
        <Inner size="small" data-testid={`${base}-small-in-standard-slot`}>
          small in a slot
        </Inner>
      }>
      <Inner size="small" data-testid={`${base}-small-in-standard`}>
        small in standard
      </Inner>
    </Outer>
    <Outer shape="standard" size="large">
      <Inner size="medium" data-testid={`${base}-medium-in-standard`}>
        medium in standard
      </Inner>
    </Outer>
    <Outer shape="wide" size="large">
      <div>
        <Inner size="medium" data-testid={`${base}-medium-two-levels-down`}>
          two levels down
        </Inner>
      </div>
    </Outer>
  </section>
)
export const NestedRadius: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="flex flex-col gap-48 p-16">
      <Cases base="default" />
      <Cases base="base48" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const [base, radii] of Object.entries(RADII)) {
      for (const [name, radius] of Object.entries(radii)) {
        const element = canvas.getByTestId(`${base}-${name}`)
        await expect(getComputedStyle(element).borderTopLeftRadius).toBe(radius)
      }
    }
  },
}
