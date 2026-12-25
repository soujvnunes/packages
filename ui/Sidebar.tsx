import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
import { Palette } from './Palette.js'
export const SIDEBAR_STATES = ['expanded', 'collapsed'] as const
export type SidebarState = (typeof SIDEBAR_STATES)[number]
type SidebarProps = React.ComponentProps<'aside'> & {
  asChild?: boolean
  'data-state'?: SidebarState
  'data-slot'?: string
}
const sidebarVariants = cva(
  'group/sidebar flex flex-col overflow-hidden max-lg:hidden lg:w-304 lg:shrink-0 lg:data-[state=collapsed]:w-84',
)
const SidebarSlot = createSlot<HTMLElement, React.ComponentProps<'aside'>>('Sidebar')
export const Sidebar = ({
  asChild = false,
  'data-slot': dataSlot = 'sidebar',
  className,
  children,
  ...rest
}: SidebarProps) => {
  const Root = asChild ? SidebarSlot : 'aside'
  return (
    <Palette
      asChild
      color="main"
      variant="elevated"
      data-slot={dataSlot}
      className={cn(sidebarVariants(), className, asChild && classNameOf(children))}>
      <Root {...rest}>{children}</Root>
    </Palette>
  )
}
