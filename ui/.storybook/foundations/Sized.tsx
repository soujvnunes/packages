import { cva } from 'class-variance-authority'
import { cn } from '../../cn'
const SIZE_UTILITIES = {
  sm: 'structure-size-sm',
  md: 'structure-size-md',
  lg: 'structure-size-lg',
} as const
export type Size = keyof typeof SIZE_UTILITIES
const sizedVariants = cva(
  'flex h-(--structure-height) items-center rounded-(--structure-radius) bg-main-20 px-(--structure-px)',
  { variants: { size: SIZE_UTILITIES } },
)
type SizedProps = React.ComponentProps<'div'> & { size: Size }
export const Sized = ({ size, className, ...props }: SizedProps) => (
  <div className={cn(sizedVariants({ size }), className)} {...props} />
)
