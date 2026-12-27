import { PALETTE_VARIANTS, type PaletteVariant } from '../../Palette'
import { Typography } from '../../Typography'
import { Example } from './Example'
import { VariantBar } from './VariantBar'
const USES = {
  layered: 'The ground: a page and its running text.',
  elevated: 'A panel on the ground: a card, a menu or a dialog.',
  filled: 'The action to take, or the item that is selected.',
  outlined: 'A field, or an action beside a filled one.',
  tinted: 'A quiet highlight: a chip, a notice or a badge.',
  flattened: 'Coloured text with no background: an error under a field, or a button that dismisses.',
} satisfies Record<PaletteVariant, string>
export const VariantTiles = () => (
  <Example label="The six variants and what each is for" className="flex flex-col gap-24">
    <VariantBar color="main" companion="accent" />
    <dl className="grid gap-16 lg:grid-cols-2">
      {PALETTE_VARIANTS.map((variant) => (
        <div key={variant}>
          <Typography asChild variant="legend">
            <dt>{variant}</dt>
          </Typography>
          <dd>{USES[variant]}</dd>
        </div>
      ))}
    </dl>
  </Example>
)
