import { Button } from './Button.js'
type SidebarTriggerProps = Omit<React.ComponentProps<typeof Button>, 'kind'>
export const SidebarTrigger = ({
  'data-slot': dataSlot = 'sidebar-trigger',
  ...rest
}: SidebarTriggerProps) => <Button {...rest} kind="icon" data-slot={dataSlot} />
