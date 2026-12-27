import { Palette, type PaletteColor, type PaletteVariant } from '../../Palette'
import { Structure } from '../../Structure'
import { Typography } from '../../Typography'
import { Circle } from './Circle'
type LayerElementProps = Pick<React.ComponentProps<'p'>, 'className' | 'children'> & {
  color: PaletteColor
  variant: PaletteVariant
}
export const LayerElement = ({ color, variant, className, children }: LayerElementProps) => (
  <Palette asChild color={color} variant={variant} className={className}>
    <Structure asChild shape="wide" leftSlot={<Circle />}>
      <Typography variant="footnote">{children}</Typography>
    </Structure>
  </Palette>
)
