import { cva, type VariantProps } from 'class-variance-authority'
import { Example } from './Example'
const scrollingExampleVariants = cva('-m-4 overflow-x-auto p-4', {
  variants: {
    gap: { 12: 'flex flex-col gap-12', 16: 'flex flex-col gap-16', 24: 'flex flex-col gap-24' },
  },
})
type ScrollingExampleProps = Omit<
  React.ComponentProps<typeof Example>,
  'className' | 'role' | 'tabIndex'
> &
  VariantProps<typeof scrollingExampleVariants>
export const ScrollingExample = ({ gap, ...props }: ScrollingExampleProps) => (
  <Example tabIndex={0} className={scrollingExampleVariants({ gap })} {...props} />
)
