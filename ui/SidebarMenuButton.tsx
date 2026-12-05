import { cva } from 'class-variance-authority'
import { Button } from './Button.js'
import { cn } from './cn.js'
type SidebarMenuButtonProps = Omit<React.ComponentProps<typeof Button>, 'kind'> & { isActive?: boolean }
const sidebarMenuButtonVariants = cva(
  'justify-start *:me-0 *:data-[slot=button-start-item]:aria-hidden:hidden aria-[current=page]:bg-(--sidebar-menu-button-background-color--current) group-data-[state=collapsed]/sidebar:justify-center group-data-[state=collapsed]/sidebar:*:last:hidden',
)
export const SidebarMenuButton = ({
  isActive = false,
  'aria-current': ariaCurrent,
  'data-slot': dataSlot = 'sidebar-menu-button',
  className,
  ...rest
}: SidebarMenuButtonProps) => (
  <Button
    {...rest}
    kind="fullWidth"
    data-slot={dataSlot}
    aria-current={isActive ? 'page' : ariaCurrent}
    className={cn(sidebarMenuButtonVariants(), className)}
  />
)
