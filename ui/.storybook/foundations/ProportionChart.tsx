import { UNITS } from './units'
const STEP = 4
const BASE_BOUNDS = { from: 40, to: 60 } as const
const BASES = UNITS.general.filter((unit) => unit >= BASE_BOUNDS.from && unit <= BASE_BOUNDS.to)
const down = (value: number) => Math.floor(value / STEP) * STEP
const up = (value: number) => Math.ceil(value / STEP) * STEP
const pixels = (value: number) => `calc(var(--spacing) * ${value})`
const sizesOf = (base: number) => ({ sm: down((base * 3) / 5), md: base, lg: down((base * 8) / 5) })
const derive = (height: number) => {
  const gap = Math.max(STEP, down(height / 5))
  const cardPadding = gap + STEP
  const cardInnerRadius = Math.max(STEP, down(height / 8))
  return {
    height,
    inline: down(height / 2),
    pill: up(height / 2),
    gap,
    quarter: height / 4,
    cardPadding,
    cardInnerRadius,
    cardRadius: cardInnerRadius + cardPadding,
  }
}
const COLUMNS = {
  height: 'Height',
  inline: 'Inline padding and icon',
  pill: 'Pill radius',
  gap: 'Gap',
  quarter: 'Padding on an icon side',
  cardPadding: 'Card kind padding',
  cardInnerRadius: 'Card kind inner radius',
  cardRadius: 'Card kind radius',
} as const
const COLUMN_KEYS = Object.keys(COLUMNS) as readonly (keyof typeof COLUMNS)[]
const DrawnSize = ({ height, inline, pill, gap, quarter }: ReturnType<typeof derive>) => (
  <span
    aria-hidden="true"
    className="inline-flex items-center bg-main text-label text-neutral uppercase"
    data-tone="main"
    style={{
      blockSize: pixels(height),
      gap: pixels(gap),
      paddingInlineStart: pixels(quarter),
      paddingInlineEnd: pixels(inline),
      borderRadius: pixels(pill),
    }}>
    <span
      className="shrink-0 rounded-4 bg-neutral-40"
      style={{ inlineSize: pixels(inline), blockSize: pixels(inline) }}
    />
    Label
  </span>
)
export const ProportionChart = () => (
  <div
    aria-label="The derivation at every base from 40 to 60"
    className="sb-unstyled flex flex-col gap-24 overflow-x-auto rounded-16 bg-surface p-16 text-body text-neutral"
    role="region"
    tabIndex={0}>
    {BASES.map((base) => (
      <table key={base} className="border-separate border-spacing-8">
        <caption className="text-start text-title">Base {base}</caption>
        <thead>
          <tr>
            <th className="text-start text-legend" scope="col">
              Size
            </th>
            {COLUMN_KEYS.map((key) => (
              <th key={key} className="text-start text-legend" scope="col">
                {COLUMNS[key]}
              </th>
            ))}
            <th className="text-start text-legend" scope="col">
              Drawn
            </th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(sizesOf(base)).map(([size, height]) => {
            const derived = derive(height)
            return (
              <tr key={size}>
                <th className="text-start text-legend" scope="row">
                  {size}
                </th>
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
  </div>
)
