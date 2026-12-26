import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Icon, type IconNode } from './Icon'
import {
  PALETTE_COLORS,
  PALETTE_VARIANTS,
  Palette,
  type PaletteColor,
  type PaletteVariant,
} from './Palette'
import { Structure } from './Structure'
const THUMB: IconNode = [['circle', { cx: '12', cy: '12', r: '10', key: 'thumb' }]]
const TRANSPARENT = 'rgba(0, 0, 0, 0)'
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
const StatefulCells = ({ color }: { color: PaletteColor }) => {
  const [on, setOn] = useState(false)
  const thumb = <Icon iconNode={THUMB} fill="currentColor" />
  return (
    <section aria-label={color} className="flex flex-col gap-12">
      <header className="flex items-center gap-12">
        <h2 className="text-title">{color}</h2>
        <Palette
          asChild
          responsive
          color={color}
          stateful={{ aria: { checked: { true: 'filled', false: 'outlined' } } }}>
          <Structure
            shape="wide"
            size="md"
            role="switch"
            aria-checked={on}
            aria-label={color}
            leftSlot={!on && thumb}
            rightSlot={on && thumb}
            className="w-64"
            onClick={() => setOn(!on)}
          />
        </Palette>
      </header>
      <ul className="grid grid-cols-2 items-start gap-12 lg:grid-cols-3">
        {PALETTE_VARIANTS.map((variant) => (
          <Palette
            key={variant}
            asChild
            color={color}
            stateful={{ data: { state: { on: variant } } }}
            className="rounded-12 p-12 text-legend">
            <li data-state={on ? 'on' : 'off'}>{variant}</li>
          </Palette>
        ))}
      </ul>
    </section>
  )
}
const paintOf = (element: Element) => {
  const { backgroundColor, color } = getComputedStyle(element)
  return { backgroundColor, color }
}
export const Stateful: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Each switch turns on the state of the six cells under it, and each cell paints its variant while that state is on.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-32">
      {PALETTE_COLORS.map((color) => (
        <StatefulCells key={color} color={color} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const color of PALETTE_COLORS) {
      const region = canvas.getByRole('region', { name: color })
      const control = within(region).getByRole('switch', { name: color })
      const cellOf = (variant: PaletteVariant) => within(region).getByText(variant)
      const paints = () =>
        Object.fromEntries(PALETTE_VARIANTS.map((variant) => [variant, paintOf(cellOf(variant))]))
      const boxes = () => {
        const { left, top, height } = region.getBoundingClientRect()
        const inside = [control, ...PALETTE_VARIANTS.map(cellOf)].map((element) => {
          const box = element.getBoundingClientRect()
          return { left: box.left - left, top: box.top - top, width: box.width, height: box.height }
        })
        return { height, inside }
      }
      const boxesOff = boxes()
      const unpainted = { backgroundColor: TRANSPARENT, color: getComputedStyle(region).color }
      const off = Object.fromEntries(PALETTE_VARIANTS.map((variant) => [variant, unpainted]))
      await expect(control).toHaveAttribute('aria-checked', 'false')
      await expect(paints()).toEqual(off)
      await userEvent.click(control)
      await expect(control).toHaveAttribute('aria-checked', 'true')
      const { layered, elevated, filled, outlined, tinted, flattened } = paints()
      const grounds = [layered, elevated, filled].map((paint) => paint?.backgroundColor)
      await expect(new Set([TRANSPARENT, ...grounds]).size).toBe(4)
      await expect(tinted?.backgroundColor).not.toBe(TRANSPARENT)
      await expect([elevated?.color, filled?.color]).toEqual([layered?.color, layered?.color])
      await expect(new Set([layered?.color, tinted?.color, flattened?.color]).size).toBe(3)
      await expect(flattened?.backgroundColor).toBe(TRANSPARENT)
      await expect(outlined).toEqual(flattened)
      await expect(getComputedStyle(cellOf('outlined')).boxShadow).not.toBe('none')
      await expect(boxes()).toEqual(boxesOff)
      await expect(cellOf('outlined').getBoundingClientRect().height).toBe(
        cellOf('tinted').getBoundingClientRect().height,
      )
      await waitFor(() => expect(paintOf(control)).toEqual(filled))
      await userEvent.click(control)
      await expect(control).toHaveAttribute('aria-checked', 'false')
      await expect(paints()).toEqual(off)
      control.blur()
    }
  },
}
