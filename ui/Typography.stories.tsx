import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Palette } from './Palette'
import { STRUCTURE_SIZES, Structure } from './Structure'
import { Typography } from './Typography'
import { TYPOGRAPHY_VARIANTS, type TypographyVariant } from './typographyVariants'
const USES = {
  footnote: 'Below paragraphs or inputs',
  label: 'Within buttons or tabs',
  legend: 'Next to, within or labelling inputs, or links',
  body: 'Paragraphs, and the typed text of a field',
  title: 'Above a paragraph, or next to footnotes',
  heading: 'Above a group of paragraphs or a title',
  headline: 'Above groups of paragraphs or a heading',
  display: 'Alone at the top of the page, above a heading or below a caption',
} satisfies Record<TypographyVariant, string>
const VARIANTS = Object.keys(TYPOGRAPHY_VARIANTS) as TypographyVariant[]
const TYPES = { sm: 'footnote', md: 'label', lg: 'legend' } as const
const PLACES = ['child', 'slot', 'element']
const TYPE_PROPERTIES = [
  'fontSize',
  'lineHeight',
  'fontWeight',
  'letterSpacing',
  'textTransform',
] as const
const typeOf = (element: Element) => {
  const style = getComputedStyle(element)
  return TYPE_PROPERTIES.map((property) => style[property])
}
type TypographyMeta = Meta<typeof Typography>
const meta = {
  title: 'Components/Typography',
  component: Typography,
  args: { children: 'Classic cars closing this week', variant: 'body' },
  argTypes: { variant: { control: 'select', options: VARIANTS } },
} satisfies TypographyMeta
export default meta
type Story = StoryObj<typeof meta>
const Unnamed = (props: { 'data-testid': string; children: string }) => (
  <Typography asChild>
    <span {...props} />
  </Typography>
)
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const typography = within(canvasElement).getByText('Classic cars closing this week')
    await expect(typography.tagName).toBe('P')
    await expect(typography.getAttribute('data-slot')).toBe('typography')
  },
}
export const Variants: Story = {
  render: () => (
    <dl className="flex flex-col gap-24">
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-col gap-4" data-testid={variant}>
          <dt>
            <Typography variant="legend">{`${variant}: ${USES[variant]}`}</Typography>
          </dt>
          <dd>
            <Typography variant={variant}>Classic cars closing this week</Typography>
          </dd>
        </div>
      ))}
    </dl>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const variant of VARIANTS) {
      await expect(
        canvas.getByTestId(variant).querySelectorAll('[data-slot="typography"]'),
      ).toHaveLength(2)
    }
  },
}
export const WithoutVariant: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="flex flex-col items-start gap-24">
      {STRUCTURE_SIZES.map((size) => (
        <div key={size} className="flex flex-wrap items-center gap-12">
          <Palette asChild responsive color="main" variant="filled">
            <Structure
              shape="wide"
              size={size}
              rightSlot={<Unnamed data-testid={`slot-${size}`}>12</Unnamed>}>
              <Unnamed data-testid={`child-${size}`}>Open lots</Unnamed>
            </Structure>
          </Palette>
          <Structure asChild shape="wide" size={size}>
            <Palette asChild color="accent" variant="tinted">
              <Unnamed data-testid={`element-${size}`}>New</Unnamed>
            </Palette>
          </Structure>
          <Typography variant={TYPES[size]} data-testid={`named-${size}`}>
            {TYPES[size]}
          </Typography>
        </div>
      ))}
      <Structure
        asChild
        shape="wide"
        size="lg"
        rightSlot={
          <Structure asChild shape="wide">
            <Palette asChild color="main" variant="tinted">
              <span>
                <Unnamed data-testid="step-md">Bids</Unnamed>
                <Structure asChild shape="wide">
                  <Palette asChild color="main" variant="filled">
                    <Unnamed data-testid="step-sm">8</Unnamed>
                  </Palette>
                </Structure>
              </span>
            </Palette>
          </Structure>
        }>
        <Palette asChild color="main" variant="layered">
          <div>
            <Unnamed data-testid="step-lg">Fusca</Unnamed>
          </div>
        </Palette>
      </Structure>
      <Typography variant="body" data-testid="around">
        Outside a Structure it keeps{' '}
        <Typography asChild>
          <strong data-testid="outside">the type of its element</strong>
        </Typography>
      </Typography>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const size of STRUCTURE_SIZES) {
      const named = typeOf(canvas.getByTestId(`named-${size}`))
      for (const place of [...PLACES, 'step']) {
        await expect(typeOf(canvas.getByTestId(`${place}-${size}`))).toEqual(named)
      }
    }
    const { fontWeight, ...outside } = getComputedStyle(canvas.getByTestId('outside'))
    await expect(Number(fontWeight)).toBeGreaterThanOrEqual(700)
    await expect(outside.fontSize).toBe(getComputedStyle(canvas.getByTestId('around')).fontSize)
  },
}
