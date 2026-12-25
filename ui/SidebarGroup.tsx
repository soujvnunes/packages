import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
type SidebarGroupProps = React.ComponentProps<'div'> & { asChild?: boolean; 'data-slot'?: string }
const sidebarGroupVariants = cva('flex flex-col gap-4 p-12')
const SidebarGroupSlot = createSlot<HTMLDivElement, React.ComponentProps<'div'>>('SidebarGroup')
export const SidebarGroup = ({
  asChild = false,
  'data-slot': dataSlot = 'sidebar-group',
  className,
  children,
  ...rest
}: SidebarGroupProps) => {
  if (asChild) {
    return (
      <SidebarGroupSlot
        {...rest}
        data-slot={dataSlot}
        className={cn(sidebarGroupVariants(), className, classNameOf(children))}>
        {children}
      </SidebarGroupSlot>
    )
  }
  return (
    <div {...rest} data-slot={dataSlot} className={cn(sidebarGroupVariants(), className)}>
      {children}
    </div>
  )
}
