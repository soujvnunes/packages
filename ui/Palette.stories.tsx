import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import {
  PALETTE_COLORS,
  PALETTE_VARIANTS,
  Palette,
  type PaletteColor,
  type PaletteVariant,
} from './Palette'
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
type ToggleCellProps = {
  color: PaletteColor
  variant: PaletteVariant
  startsPressed: boolean
}
const ToggleCell = ({ color, variant, startsPressed }: ToggleCellProps) => {
  const [pressed, setPressed] = useState(startsPressed)
  return (
    <Palette
      asChild
      color={color}
      variant={variant}
      stateful={{ aria: { pressed: true } }}
      className="rounded-12 p-12 text-legend">
      <button type="button" aria-pressed={pressed} onClick={() => setPressed(!pressed)}>
        {variant}, {pressed ? 'pressed' : 'at rest'}
      </button>
    </Palette>
  )
}
const paintOf = (cell: Element) => {
  const { backgroundColor, color } = getComputedStyle(cell)
  return { backgroundColor, color }
}
export const Stateful: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A pressed cell takes the filled paint of its colour, so the filled variant reads the same at rest and pressed.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-24">
      {PALETTE_COLORS.map((color) => (
        <section key={color} aria-label={color}>
          <ul className="grid gap-12 lg:grid-cols-3">
            {PALETTE_VARIANTS.map((variant) => (
              <li key={variant} data-testid={`${color}-${variant}`} className="grid grid-cols-2 gap-4">
                <ToggleCell color={color} variant={variant} startsPressed={false} />
                <ToggleCell color={color} variant={variant} startsPressed />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const color of PALETTE_COLORS) {
      const cellsOf = (variant: PaletteVariant) => {
        const pair = within(canvas.getByTestId(`${color}-${variant}`))
        const [atRest, carried] = pair.getAllByRole('button')
        if (!atRest || !carried) throw new Error(`The ${variant} pair of ${color} is missing.`)
        return { atRest, carried }
      }
      const filled = paintOf(cellsOf('filled').carried)
      for (const variant of PALETTE_VARIANTS) {
        const { atRest, carried } = cellsOf(variant)
        const rest = paintOf(atRest)
        await expect(atRest).toHaveAttribute('aria-pressed', 'false')
        await expect(carried).toHaveAttribute('aria-pressed', 'true')
        await expect(paintOf(carried)).toEqual(filled)
        await expect(rest.backgroundColor === filled.backgroundColor).toBe(variant === 'filled')
        await userEvent.click(atRest)
        await userEvent.click(carried)
        await expect(atRest).toHaveAttribute('aria-pressed', 'true')
        await expect(carried).toHaveAttribute('aria-pressed', 'false')
        await expect(paintOf(atRest)).toEqual(filled)
        await expect(paintOf(carried)).toEqual(rest)
        await userEvent.click(atRest)
        await userEvent.click(carried)
        carried.blur()
      }
    }
  },
}
