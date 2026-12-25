import { createSlot } from '@radix-ui/react-slot'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
type SidebarMenuItemProps = React.ComponentProps<'li'> & { asChild?: boolean; 'data-slot'?: string }
const SidebarMenuItemSlot = createSlot<HTMLLIElement, React.ComponentProps<'li'>>('SidebarMenuItem')
export const SidebarMenuItem = ({
  asChild = false,
  'data-slot': dataSlot = 'sidebar-menu-item',
  className,
  children,
  ...rest
}: SidebarMenuItemProps) => {
  if (asChild) {
    return (
      <SidebarMenuItemSlot
        {...rest}
        data-slot={dataSlot}
        className={cn(className, classNameOf(children))}>
        {children}
      </SidebarMenuItemSlot>
    )
  }
  return (
    <li {...rest} data-slot={dataSlot} className={className}>
      {children}
    </li>
  )
}
