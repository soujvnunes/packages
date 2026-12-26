import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
import { Palette } from './Palette.js'
import { Structure } from './Structure.js'
type SidebarMenuButtonProps = Omit<React.ComponentProps<typeof Structure>, 'shape'> & {
  isActive?: boolean
}
const sidebarMenuButtonVariants = cva(
  'flex w-full text-label uppercase group-data-[state=collapsed]/sidebar:justify-center group-data-[state=collapsed]/sidebar:px-(--structure-slot-px) group-data-[state=collapsed]/sidebar:*:last:hidden',
)
export const SidebarMenuButton = ({
  isActive = false,
  size,
  'aria-current': ariaCurrent,
  'data-slot': dataSlot = 'sidebar-menu-button',
  className,
  ...rest
}: SidebarMenuButtonProps) => (
  <Palette
    asChild
    responsive
    color="main"
    stateful={{ aria: { current: { true: 'filled', false: 'flattened' } } }}
    data-slot={dataSlot}
    className={cn(sidebarMenuButtonVariants(), className)}>
    <Structure
      {...rest}
      shape="wide"
      size={size ?? 'md'}
      aria-current={isActive ? 'page' : ariaCurrent}
    />
  </Palette>
)
