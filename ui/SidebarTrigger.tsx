import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
import { Structure } from './Structure.js'
type SidebarTriggerProps = Omit<React.ComponentProps<typeof Structure>, 'shape'>
const sidebarTriggerVariants = cva(
  'cursor-pointer border border-transparent text-label text-neutral uppercase group-data-[state=collapsed]/sidebar:self-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:pointer-events-none disabled:text-neutral-60 aria-disabled:pointer-events-none aria-disabled:text-neutral-60 motion-safe:transition-colors',
)
export const SidebarTrigger = ({
  size,
  'data-slot': dataSlot = 'sidebar-trigger',
  className,
  ...rest
}: SidebarTriggerProps) => (
  <Structure
    {...rest}
    shape="square"
    size={size ?? 'medium'}
    data-slot={dataSlot}
    className={cn(sidebarTriggerVariants(), className)}
  />
)
