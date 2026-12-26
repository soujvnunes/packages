import { PALETTE_VARIANTS, Palette, type PaletteVariant } from '../../Palette'
import { Structure } from '../../Structure'
import { Typography } from '../../Typography'
import { FoundationsPanel } from './FoundationsPanel'
const USES = {
  layered: 'The ground: a page and its running text.',
  elevated: 'A panel on the ground: a card, a menu or a dialog.',
  filled: 'The action to take, or the item that is selected.',
  outlined: 'A field, or an action beside a filled one.',
  tinted: 'A quiet highlight: a chip, a notice or a badge.',
  flattened: 'Coloured text with no background: an error under a field, or a button that dismisses.',
} satisfies Record<PaletteVariant, string>
const Tile = ({
  variant,
  children,
  ...props
}: Pick<React.ComponentProps<'div'>, 'className' | 'children'> & { variant: PaletteVariant }) => (
  <Palette asChild color="main" variant={variant}>
    <Structure asChild shape="standard" size="md">
      <div {...props}>
        <Typography variant="legend">{variant}</Typography>
        <Typography variant="body">{USES[variant]}</Typography>
        {children}
      </div>
    </Structure>
  </Palette>
)
export const VariantTiles = () => (
  <FoundationsPanel label="The six variants and what each is for">
    <Tile variant="layered" className="flex w-full">
      <ul className="grid w-full grid-cols-1 gap-12 lg:grid-cols-3">
        {PALETTE_VARIANTS.filter((variant) => variant !== 'layered').map((variant) => (
          <li key={variant} className="flex">
            <Tile variant={variant} className="flex w-full" />
          </li>
        ))}
      </ul>
    </Tile>
  </FoundationsPanel>
)
