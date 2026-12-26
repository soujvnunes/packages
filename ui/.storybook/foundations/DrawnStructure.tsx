import { Palette } from '../../Palette'
import { Structure } from '../../Structure'
type DrawnStructureProps = Pick<
  React.ComponentProps<typeof Structure>,
  'shape' | 'size' | 'leftSlot' | 'className' | 'children'
> &
  Pick<React.ComponentProps<typeof Palette>, 'variant'> & { 'data-testid': string }
export const DrawnStructure = ({ variant, className, children, ...props }: DrawnStructureProps) => (
  <Palette asChild color="main" variant={variant} className="text-footnote outline outline-main-60">
    <Structure asChild align="center" className={className} {...props}>
      <span>{children}</span>
    </Structure>
  </Palette>
)
