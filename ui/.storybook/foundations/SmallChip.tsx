import { Palette } from '../../Palette'
import { Structure } from '../../Structure'
import { Typography } from '../../Typography'
type SmallChipProps = Pick<React.ComponentProps<typeof Structure>, 'children' | 'leftSlot' | 'size'>
export const SmallChip = ({ size = 'sm', leftSlot, children }: SmallChipProps) => (
  <Structure asChild shape="wide" size={size} leftSlot={leftSlot}>
    <Palette asChild color="accent" variant="tinted">
      <Typography asChild variant="label">
        <span>{children}</span>
      </Typography>
    </Palette>
  </Structure>
)
