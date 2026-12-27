import { Palette } from '../../Palette'
import { Structure } from '../../Structure'
import { Typography } from '../../Typography'
type DrawnStructureProps = Pick<
  React.ComponentProps<typeof Structure>,
  'shape' | 'size' | 'align' | 'leftSlot' | 'className' | 'children'
> &
  Pick<React.ComponentProps<typeof Palette>, 'variant'> & { 'data-testid': string }
export const DrawnStructure = ({ variant, className, children, ...props }: DrawnStructureProps) => (
  <Palette asChild color="main" variant={variant} className="outline outline-main-60">
    <Structure asChild align="center" className={className} {...props}>
      <Typography asChild>
        <span>{children}</span>
      </Typography>
    </Structure>
  </Palette>
)
