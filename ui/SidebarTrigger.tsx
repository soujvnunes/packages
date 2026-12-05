import { cva } from 'class-variance-authority'
import { Button } from './Button.js'
import { cn } from './cn.js'
type SidebarTriggerProps = Omit<React.ComponentProps<typeof Button>, 'kind'>
const sidebarTriggerVariants = cva('group-data-[state=collapsed]/sidebar:self-center')
export const SidebarTrigger = ({
  'data-slot': dataSlot = 'sidebar-trigger',
  className,
  ...rest
}: SidebarTriggerProps) => (
  <Button
    {...rest}
    kind="icon"
    data-slot={dataSlot}
    className={cn(sidebarTriggerVariants(), className)}
  />
)
