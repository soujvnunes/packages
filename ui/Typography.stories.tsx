import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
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
type TypographyMeta = Meta<typeof Typography>
const meta = {
  title: 'Components/Typography',
  component: Typography,
  args: { children: 'Classic cars closing this week', variant: 'body' },
  argTypes: { variant: { control: 'select', options: VARIANTS } },
} satisfies TypographyMeta
export default meta
type Story = StoryObj<typeof meta>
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
