import { cva } from 'class-variance-authority'
import { cn } from '../../cn'
const SIZE_UTILITIES = {
  small: 'structure-size-small',
  medium: 'structure-size-medium',
  large: 'structure-size-large',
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
