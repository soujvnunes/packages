import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
import { TYPOGRAPHY_VARIANTS, type TypographyVariant } from './typographyVariants.js'
type TypographyProps = React.ComponentProps<'p'> & { variant?: TypographyVariant; asChild?: boolean }
const typographyVariants = cva('', {
  variants: { variant: TYPOGRAPHY_VARIANTS },
  defaultVariants: { variant: 'body' },
})
const TypographySlot = createSlot<HTMLParagraphElement, React.ComponentProps<'p'>>('Typography')
export const Typography = ({
  variant,
  asChild = false,
  className,
  children,
  ...rest
}: TypographyProps) => {
  const Root = asChild ? TypographySlot : 'p'
  return (
    <Root
      {...rest}
      data-slot="typography"
      className={cn(typographyVariants({ variant }), className, asChild && classNameOf(children))}>
      {children}
    </Root>
  )
}
