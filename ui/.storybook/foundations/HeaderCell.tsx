type HeaderCellProps = Omit<React.ComponentProps<'th'>, 'className' | 'scope'> & {
  scope: 'col' | 'row'
}
export const HeaderCell = (props: HeaderCellProps) => (
  <th className="text-start text-footnote" {...props} />
)
