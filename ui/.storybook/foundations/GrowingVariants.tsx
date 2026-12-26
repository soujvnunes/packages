import { FoundationsPanel } from './FoundationsPanel'
import { TypeSpecimen } from './TypeSpecimen'
const GROWING = [
  { variant: 'heading', phone: 20, wide: 28 },
  { variant: 'headline', phone: 32, wide: 44 },
  { variant: 'display', phone: 52, wide: 72 },
] as const
const styleOf = (size: number): React.CSSProperties => ({
  fontSize: `var(--type-${size}-size)`,
  lineHeight: `var(--type-${size}-line)`,
})
export const GrowingVariants = () => (
  <FoundationsPanel gap={24} label="The three variants that grow, below lg and from it">
    {GROWING.map(({ variant, phone, wide }) => (
      <figure key={variant} className="flex flex-col gap-8">
        <figcaption className="text-legend">{variant}</figcaption>
        <TypeSpecimen variant={variant} style={styleOf(phone)}>
          Lot 12
        </TypeSpecimen>
        <TypeSpecimen variant={variant} style={styleOf(wide)}>
          Lot 12
        </TypeSpecimen>
      </figure>
    ))}
  </FoundationsPanel>
)
