import themeStylesheet from '../../theme.css?raw'
import { themeContrast } from '../../themeContrast'
const MINIMUM_RATIO = 4.5
const CONTRAST = themeContrast(themeStylesheet)
type Role = keyof typeof CONTRAST
const ROLES = Object.keys(CONTRAST) as readonly Role[]
const COLUMNS = {
  darkPage: { label: 'Text on the page, dark', read: (role: Role) => CONTRAST[role].dark.page },
  darkSurface: { label: 'Text on a surface, dark', read: (role: Role) => CONTRAST[role].dark.surface },
  lightPage: { label: 'Text on the page, light', read: (role: Role) => CONTRAST[role].light.page },
  lightSurface: {
    label: 'Text on a surface, light',
    read: (role: Role) => CONTRAST[role].light.surface,
  },
  on: { label: 'On colour on the base', read: (role: Role) => CONTRAST[role].on },
} as const
const COLUMN_KEYS = Object.keys(COLUMNS) as readonly (keyof typeof COLUMNS)[]
const VERDICTS = { pass: 'passes', fail: 'fails' } as const
const verdictOf = (ratio: number) => VERDICTS[ratio >= MINIMUM_RATIO ? 'pass' : 'fail']
export const ContrastTable = () => (
  <div
    aria-label="The measured contrast ratio of each role"
    className="sb-unstyled flex flex-col gap-12 overflow-x-auto rounded-16 bg-surface p-16 text-body text-neutral"
    role="region"
    tabIndex={0}>
    <table aria-describedby="contrast-table-note" className="border-separate border-spacing-8">
      <thead>
        <tr>
          <th className="text-start text-legend" scope="col">
            Role
          </th>
          {COLUMN_KEYS.map((key) => (
            <th key={key} className="text-start text-legend" scope="col">
              {COLUMNS[key].label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {ROLES.map((role) => (
          <tr key={role}>
            <th className="text-start text-legend" scope="row">
              {role}
            </th>
            {COLUMN_KEYS.map((key) => {
              const ratio = COLUMNS[key].read(role)
              return (
                <td key={key}>
                  {ratio.toFixed(2)} to 1, {verdictOf(ratio)}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-footnote text-neutral-60" id="contrast-table-note">
      Each ratio is measured from the theme&apos;s own stylesheet. Text passes at {MINIMUM_RATIO} to 1.
      The text colour is the role&apos;s text alias, on the page and on a surface in each scheme, and
      the on colour is the text on a fill of the role&apos;s base.
    </p>
  </div>
)
