import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
import { Structure } from './Structure.js'
type SidebarMenuButtonProps = Omit<React.ComponentProps<typeof Structure>, 'shape'> & {
  isActive?: boolean
}
const sidebarMenuButtonVariants = cva(
  'flex w-full cursor-pointer border border-transparent text-label text-neutral uppercase group-data-[state=collapsed]/sidebar:justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:pointer-events-none disabled:text-neutral-60 aria-disabled:pointer-events-none aria-disabled:text-neutral-60 aria-[current=page]:bg-neutral-10 motion-safe:transition-colors group-data-[state=collapsed]/sidebar:px-(--structure-slot-px) group-data-[state=collapsed]/sidebar:*:last:hidden',
)
export const SidebarMenuButton = ({
  isActive = false,
  size,
  'aria-current': ariaCurrent,
  'data-slot': dataSlot = 'sidebar-menu-button',
  className,
  ...rest
}: SidebarMenuButtonProps) => (
  <Structure
    {...rest}
    shape="wide"
    size={size ?? 'medium'}
    data-slot={dataSlot}
    aria-current={isActive ? 'page' : ariaCurrent}
    className={cn(sidebarMenuButtonVariants(), className)}
  />
)
