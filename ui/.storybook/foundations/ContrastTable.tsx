import themeStylesheet from '../../theme.css?raw'
import { themeContrast } from '../../themeContrast'
import { FoundationsPanel } from './FoundationsPanel'
import { HeaderCell } from './HeaderCell'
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
  <FoundationsPanel gap={12} label="The measured contrast ratio of each role">
    <table aria-describedby="contrast-table-note" className="border-separate border-spacing-8">
      <thead>
        <tr>
          <HeaderCell scope="col">Role</HeaderCell>
          {COLUMN_KEYS.map((key) => (
            <HeaderCell key={key} scope="col">
              {COLUMNS[key].label}
            </HeaderCell>
          ))}
        </tr>
      </thead>
      <tbody>
        {ROLES.map((role) => (
          <tr key={role}>
            <HeaderCell scope="row">{role}</HeaderCell>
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
  </FoundationsPanel>
)
