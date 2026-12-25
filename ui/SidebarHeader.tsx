import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
type SidebarHeaderProps = React.ComponentProps<'div'> & { asChild?: boolean; 'data-slot'?: string }
const sidebarHeaderVariants = cva('flex shrink-0 flex-col gap-4 p-12')
const SidebarHeaderSlot = createSlot<HTMLDivElement, React.ComponentProps<'div'>>('SidebarHeader')
export const SidebarHeader = ({
  asChild = false,
  'data-slot': dataSlot = 'sidebar-header',
  className,
  children,
  ...rest
}: SidebarHeaderProps) => {
  if (asChild) {
    return (
      <SidebarHeaderSlot
        {...rest}
        data-slot={dataSlot}
        className={cn(sidebarHeaderVariants(), className, classNameOf(children))}>
        {children}
      </SidebarHeaderSlot>
    )
  }
  return (
    <div {...rest} data-slot={dataSlot} className={cn(sidebarHeaderVariants(), className)}>
      {children}
    </div>
  )
}
