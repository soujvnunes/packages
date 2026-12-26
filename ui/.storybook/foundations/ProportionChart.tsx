import { Palette } from '../../Palette'
import { FoundationsPanel } from './FoundationsPanel'
import { HeaderCell } from './HeaderCell'
import { UNITS } from './units'
const STEP = 4
const BASE_BOUNDS = { from: 40, to: 60 } as const
const RADIUS_BASE = 20
const BASES = UNITS.general.filter((unit) => unit >= BASE_BOUNDS.from && unit <= BASE_BOUNDS.to)
const down = (value: number) => Math.floor(value / STEP) * STEP
const up = (value: number) => Math.ceil(value / STEP) * STEP
const pixels = (value: number) => `calc(var(--spacing) * ${value})`
const sizesOf = (base: number) => ({
  sm: { height: down((base * 3) / 5), radius: up((RADIUS_BASE * 3) / 5) },
  md: { height: base, radius: RADIUS_BASE },
  lg: { height: down((base * 8) / 5), radius: up((RADIUS_BASE * 8) / 5) },
})
const derive = ({ height, radius }: { height: number; radius: number }) => {
  const gap = Math.max(STEP, down(height / 5))
  const padding = gap + STEP
  const standardRadius = up((radius * 3) / 4)
  return {
    height,
    inline: down(height / 2),
    quarter: height / 4,
    gap,
    padding,
    radius,
    standardRadius,
    inner: Math.max(0, standardRadius - padding),
  }
}
const COLUMNS = {
  height: 'Height',
  inline: 'Inline padding and icon',
  quarter: 'Padding on a slot side',
  gap: 'Gap',
  padding: 'Standard padding',
  radius: 'Radius',
  standardRadius: 'Standard radius',
  inner: 'Radius inside standard',
} as const
const COLUMN_KEYS = Object.keys(COLUMNS) as readonly (keyof typeof COLUMNS)[]
const DrawnSize = ({ height, inline, quarter, gap, radius }: ReturnType<typeof derive>) => (
  <Palette
    asChild
    color="main"
    variant="filled"
    className="inline-flex items-center text-label uppercase">
    <span
      aria-hidden="true"
      style={{
        blockSize: pixels(height),
        gap: pixels(gap),
        paddingInlineStart: pixels(quarter),
        paddingInlineEnd: pixels(inline),
        borderRadius: pixels(radius),
      }}>
      <span
        className="shrink-0 rounded-4 bg-current opacity-40"
        style={{ inlineSize: pixels(inline), blockSize: pixels(inline) }}
      />
      Label
    </span>
  </Palette>
)
export const ProportionChart = () => (
  <FoundationsPanel gap={24} label="The derivation at every height base from 40 to 60">
    {BASES.map((base) => (
      <table key={base} className="border-separate border-spacing-8">
        <caption className="text-start text-title">Height base {base}</caption>
        <thead>
          <tr>
            <HeaderCell scope="col">Size</HeaderCell>
            {COLUMN_KEYS.map((key) => (
              <HeaderCell key={key} scope="col">
                {COLUMNS[key]}
              </HeaderCell>
            ))}
            <HeaderCell scope="col">Drawn</HeaderCell>
          </tr>
        </thead>
        <tbody>
          {Object.entries(sizesOf(base)).map(([size, dimensions]) => {
            const derived = derive(dimensions)
            return (
              <tr key={size}>
                <HeaderCell scope="row">{size}</HeaderCell>
                {COLUMN_KEYS.map((key) => (
                  <td key={key}>{derived[key]}</td>
                ))}
                <td>
                  <DrawnSize {...derived} />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    ))}
  </FoundationsPanel>
)
