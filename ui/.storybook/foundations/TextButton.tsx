import { Palette } from '../../Palette'
import { Structure } from '../../Structure'
import { Typography } from '../../Typography'
type TextButtonProps = Pick<React.ComponentProps<typeof Structure>, 'children' | 'leftSlot' | 'size'> &
  Pick<React.ComponentProps<typeof Palette>, 'variant'>
export const TextButton = ({ variant, size = 'md', leftSlot, children }: TextButtonProps) => (
  <Palette asChild responsive color="main" variant={variant}>
    <Structure shape="wide" size={size} leftSlot={leftSlot}>
      <Typography asChild>
        <span>{children}</span>
      </Typography>
    </Structure>
  </Palette>
)
