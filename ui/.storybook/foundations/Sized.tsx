import { cva } from 'class-variance-authority'
import { cn } from '../../cn'
const SIZE_UTILITIES = { sm: 'button-size-sm', md: 'button-size-md', lg: 'button-size-lg' } as const
export type Size = keyof typeof SIZE_UTILITIES
const sizedVariants = cva(
  'flex h-(--button-height) items-center rounded-(--button-radius) bg-main-20 px-(--button-px)',
  { variants: { size: SIZE_UTILITIES } },
)
type SizedProps = React.ComponentProps<'div'> & { size: Size }
export const Sized = ({ size, className, ...props }: SizedProps) => (
  <div className={cn(sizedVariants({ size }), className)} {...props} />
)
