import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { PALETTE_COLORS, PALETTE_VARIANTS, Palette } from './Palette'
type PaletteMeta = Meta<typeof Palette>
const meta = {
  title: 'Components/Palette',
  component: Palette,
  argTypes: {
    color: { control: 'select', options: PALETTE_COLORS },
    variant: { control: 'select', options: PALETTE_VARIANTS },
    stateful: { control: false },
  },
} satisfies PaletteMeta
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-32">
      {PALETTE_COLORS.map((color) => (
        <section key={color} aria-label={color} className="flex flex-col gap-12">
          <h2 className="text-title">{color}</h2>
          <ul className="grid grid-cols-2 gap-12 lg:grid-cols-3">
            {PALETTE_VARIANTS.map((variant) => (
              <Palette
                key={variant}
                asChild
                color={color}
                variant={variant}
                className="rounded-12 p-12 text-legend">
                <li>{variant}</li>
              </Palette>
            ))}
            <Palette
              asChild
              color={color}
              variant="elevated"
              className="col-span-full flex flex-wrap items-center gap-12 rounded-20 p-12 text-legend">
              <li>
                on elevated
                {PALETTE_VARIANTS.map((variant) => (
                  <Palette
                    key={variant}
                    asChild
                    color={color}
                    variant={variant}
                    className="rounded-8 px-8 py-4 text-footnote">
                    <span>{variant}</span>
                  </Palette>
                ))}
              </li>
            </Palette>
          </ul>
        </section>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const grounds = PALETTE_COLORS.map((color) => {
      const cell = within(within(canvasElement).getByRole('region', { name: color })).getAllByText(
        'filled',
      )[0]
      if (!cell) throw new Error(`The filled cell of ${color} is missing.`)
      return getComputedStyle(cell).backgroundColor
    })
    await expect(new Set(grounds).size).toBe(PALETTE_COLORS.length)
  },
}
export const Responsive: Story = {
  render: () => (
    <div className="flex flex-col gap-24">
      {PALETTE_COLORS.map((color) => (
        <section key={color} aria-label={color} className="flex flex-wrap gap-12">
          {PALETTE_VARIANTS.map((variant) => (
            <Palette
              key={variant}
              asChild
              responsive
              color={color}
              variant={variant}
              className="rounded-12 p-12 text-legend">
              <button type="button">{variant}</button>
            </Palette>
          ))}
          <Palette
            asChild
            responsive
            color={color}
            variant="filled"
            className="rounded-12 p-12 text-legend">
            <button type="button" disabled>
              disabled
            </button>
          </Palette>
        </section>
      ))}
    </div>
  ),
}
export const Stateful: Story = {
  render: () => (
    <div className="flex flex-col gap-24">
      {PALETTE_COLORS.map((color) => (
        <section key={color} aria-label={color} className="flex flex-wrap gap-12">
          <Palette
            data-testid={`${color}-filled`}
            color={color}
            variant="filled"
            className="rounded-12 p-12 text-legend">
            filled
          </Palette>
          {PALETTE_VARIANTS.map((variant) => (
            <Palette
              key={variant}
              asChild
              color={color}
              variant={variant}
              stateful={{ aria: { pressed: true } }}
              className="rounded-12 p-12 text-legend">
              <button type="button" aria-pressed>
                {variant}, pressed
              </button>
            </Palette>
          ))}
        </section>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const color of PALETTE_COLORS) {
      const filled = getComputedStyle(canvas.getByTestId(`${color}-filled`))
      const pressed = within(canvas.getByRole('region', { name: color })).getAllByRole('button', {
        pressed: true,
      })
      await expect(pressed).toHaveLength(PALETTE_VARIANTS.length)
      for (const button of pressed) {
        await expect(getComputedStyle(button).backgroundColor).toBe(filled.backgroundColor)
        await expect(getComputedStyle(button).color).toBe(filled.color)
      }
    }
  },
}
