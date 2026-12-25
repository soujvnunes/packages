import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
type SidebarMenuProps = React.ComponentProps<'ul'> & { asChild?: boolean; 'data-slot'?: string }
const sidebarMenuVariants = cva('flex flex-col gap-4')
const SidebarMenuSlot = createSlot<HTMLUListElement, React.ComponentProps<'ul'>>('SidebarMenu')
export const SidebarMenu = ({
  asChild = false,
  'data-slot': dataSlot = 'sidebar-menu',
  className,
  children,
  ...rest
}: SidebarMenuProps) => {
  if (asChild) {
    return (
      <SidebarMenuSlot
        {...rest}
        data-slot={dataSlot}
        className={cn(sidebarMenuVariants(), className, classNameOf(children))}>
        {children}
      </SidebarMenuSlot>
    )
  }
  return (
    <ul {...rest} data-slot={dataSlot} className={cn(sidebarMenuVariants(), className)}>
      {children}
    </ul>
  )
}
