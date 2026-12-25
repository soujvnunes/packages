import { cva, type VariantProps } from 'class-variance-authority'
const headerCellVariants = cva('text-legend', {
  variants: { align: { start: 'text-start', end: 'text-end' } },
})
type HeaderCellProps = Omit<React.ComponentProps<'th'>, 'align' | 'className' | 'scope'> &
  VariantProps<typeof headerCellVariants> & { scope: 'col' | 'row' }
export const HeaderCell = ({ align = 'start', ...props }: HeaderCellProps) => (
  <th className={headerCellVariants({ align })} {...props} />
)
