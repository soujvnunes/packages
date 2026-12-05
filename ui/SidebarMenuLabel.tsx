import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
type SidebarMenuLabelProps = React.ComponentProps<'span'> & { asChild?: boolean; 'data-slot'?: string }
const sidebarMenuLabelVariants = cva('group-data-[state=collapsed]/sidebar:sr-only')
const SidebarMenuLabelSlot = createSlot<HTMLSpanElement, React.ComponentProps<'span'>>(
  'SidebarMenuLabel',
)
export const SidebarMenuLabel = ({
  asChild = false,
  'data-slot': dataSlot = 'sidebar-menu-label',
  className,
  children,
  ...rest
}: SidebarMenuLabelProps) => {
  if (asChild) {
    return (
      <SidebarMenuLabelSlot
        {...rest}
        data-slot={dataSlot}
        className={cn(sidebarMenuLabelVariants(), className, classNameOf(children))}>
        {children}
      </SidebarMenuLabelSlot>
    )
  }
  return (
    <span {...rest} data-slot={dataSlot} className={cn(sidebarMenuLabelVariants(), className)}>
      {children}
    </span>
  )
}
