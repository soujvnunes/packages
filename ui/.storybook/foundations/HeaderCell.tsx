const ALIGNS = { start: 'text-start text-legend', end: 'text-end text-legend' } as const
type HeaderCellProps = Omit<React.ComponentProps<'th'>, 'align' | 'className' | 'scope'> & {
  align?: keyof typeof ALIGNS
  scope: 'col' | 'row'
}
export const HeaderCell = ({ align = 'start', ...props }: HeaderCellProps) => (
  <th className={ALIGNS[align]} {...props} />
)
