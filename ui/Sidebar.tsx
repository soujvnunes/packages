import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
export const SIDEBAR_STATES = ['expanded', 'collapsed'] as const
export type SidebarState = (typeof SIDEBAR_STATES)[number]
type SidebarProps = React.ComponentProps<'aside'> & {
  asChild?: boolean
  'data-state'?: SidebarState
  'data-slot'?: string
}
const sidebarVariants = cva(
  'group/sidebar flex flex-col overflow-hidden border-r border-(--sidebar-border-color) bg-(--sidebar-background-color) text-(--sidebar-text-color) max-lg:hidden lg:w-304 lg:shrink-0 lg:data-[state=collapsed]:w-84',
)
const SidebarSlot = createSlot<HTMLElement, React.ComponentProps<'aside'>>('Sidebar')
export const Sidebar = ({
  asChild = false,
  'data-slot': dataSlot = 'sidebar',
  className,
  children,
  ...rest
}: SidebarProps) => {
  if (asChild) {
    return (
      <SidebarSlot
        {...rest}
        data-slot={dataSlot}
        className={cn(sidebarVariants(), className, classNameOf(children))}>
        {children}
      </SidebarSlot>
    )
  }
  return (
    <aside {...rest} data-slot={dataSlot} className={cn(sidebarVariants(), className)}>
      {children}
    </aside>
  )
}
