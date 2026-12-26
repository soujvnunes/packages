import { Palette } from '../../Palette'
import { Typography } from '../../Typography'
export const QuietText = ({ children }: Pick<React.ComponentProps<'span'>, 'children'>) => (
  <Palette asChild color="main" variant="flattened">
    <Typography asChild variant="footnote">
      <span>{children}</span>
    </Typography>
  </Palette>
)
