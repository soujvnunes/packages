import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
type SidebarContentProps = React.ComponentProps<'div'> & { asChild?: boolean; 'data-slot'?: string }
const sidebarContentVariants = cva('relative flex min-h-0 flex-1 flex-col overflow-y-auto')
const SidebarContentSlot = createSlot<HTMLDivElement, React.ComponentProps<'div'>>('SidebarContent')
export const SidebarContent = ({
  asChild = false,
  'data-slot': dataSlot = 'sidebar-content',
  className,
  children,
  ...rest
}: SidebarContentProps) => {
  if (asChild) {
    return (
      <SidebarContentSlot
        {...rest}
        data-slot={dataSlot}
        className={cn(sidebarContentVariants(), className, classNameOf(children))}>
        {children}
      </SidebarContentSlot>
    )
  }
  return (
    <div {...rest} data-slot={dataSlot} className={cn(sidebarContentVariants(), className)}>
      {children}
    </div>
  )
}
