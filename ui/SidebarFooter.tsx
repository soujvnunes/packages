import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
type SidebarFooterProps = React.ComponentProps<'div'> & { asChild?: boolean; 'data-slot'?: string }
const sidebarFooterVariants = cva('flex shrink-0 flex-col gap-4 p-12')
const SidebarFooterSlot = createSlot<HTMLDivElement, React.ComponentProps<'div'>>('SidebarFooter')
export const SidebarFooter = ({
  asChild = false,
  'data-slot': dataSlot = 'sidebar-footer',
  className,
  children,
  ...rest
}: SidebarFooterProps) => {
  if (asChild) {
    return (
      <SidebarFooterSlot
        {...rest}
        data-slot={dataSlot}
        className={cn(sidebarFooterVariants(), className, classNameOf(children))}>
        {children}
      </SidebarFooterSlot>
    )
  }
  return (
    <div {...rest} data-slot={dataSlot} className={cn(sidebarFooterVariants(), className)}>
      {children}
    </div>
  )
}
