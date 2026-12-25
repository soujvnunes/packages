import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
import { Palette } from './Palette.js'
import { Structure } from './Structure.js'
type SidebarTriggerProps = Omit<React.ComponentProps<typeof Structure>, 'shape'>
const sidebarTriggerVariants = cva(
  'text-label uppercase group-data-[state=collapsed]/sidebar:self-center',
)
export const SidebarTrigger = ({
  size,
  'data-slot': dataSlot = 'sidebar-trigger',
  className,
  ...rest
}: SidebarTriggerProps) => (
  <Palette
    asChild
    responsive
    color="main"
    variant="flattened"
    data-slot={dataSlot}
    className={cn(sidebarTriggerVariants(), className)}>
    <Structure {...rest} shape="square" size={size ?? 'medium'} />
  </Palette>
)
