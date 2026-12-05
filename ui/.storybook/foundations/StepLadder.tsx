interface StepLadderProps {
  label: string
  units: readonly number[]
}
export const StepLadder = ({ label, units }: StepLadderProps) => (
  <div
    aria-label={label}
    className="sb-unstyled overflow-x-auto rounded-16 bg-surface p-16 text-body text-neutral"
    role="region"
    tabIndex={0}>
    <table className="border-separate border-spacing-8">
      <tbody>
        {units.map((unit) => (
          <tr key={unit}>
            <th className="text-end text-legend" scope="row">
              {unit}
            </th>
            <td>
              <span
                aria-hidden="true"
                className="block h-12 rounded-4 bg-main"
                style={{ inlineSize: `calc(var(--spacing) * ${unit})` }}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
