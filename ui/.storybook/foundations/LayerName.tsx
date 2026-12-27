import { cn } from '../../cn'
import { Typography } from '../../Typography'
import { Circle } from './Circle'
type LayerNameProps = Pick<React.ComponentProps<'p'>, 'className' | 'children'>
export const LayerName = ({ className, children }: LayerNameProps) => (
  <Typography variant="legend" className={cn('flex items-center gap-8 *:shrink-0', className)}>
    <Circle />
    {children}
  </Typography>
)
