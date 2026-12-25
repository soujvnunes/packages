import themeStylesheet from '../../theme.css?raw'
import { themeContrast } from '../../themeContrast'
import { FoundationsPanel } from './FoundationsPanel'
import { HeaderCell } from './HeaderCell'
const MINIMUM_RATIO = 4.5
const CONTRAST = themeContrast(themeStylesheet)
type Role = keyof typeof CONTRAST
type Scheme = keyof (typeof CONTRAST)[Role]
type Variant = keyof (typeof CONTRAST)[Role][Scheme]
const ROLES = Object.keys(CONTRAST) as readonly Role[]
const SCHEMES = Object.keys(CONTRAST.main) as readonly Scheme[]
const VARIANTS = Object.keys(CONTRAST.main.dark) as readonly Variant[]
const COLUMNS = SCHEMES.flatMap((scheme) =>
  VARIANTS.map((variant) => ({ scheme, variant, label: `${variant}, ${scheme}` })),
)
const VERDICTS = { pass: 'passes', fail: 'fails' } as const
const verdictOf = (ratio: number) => VERDICTS[ratio >= MINIMUM_RATIO ? 'pass' : 'fail']
export const ContrastTable = () => (
  <FoundationsPanel gap={12} label="The measured contrast ratio of each role">
    <table aria-describedby="contrast-table-note" className="border-separate border-spacing-8">
      <thead>
        <tr>
          <HeaderCell scope="col">Role</HeaderCell>
          {COLUMNS.map(({ label }) => (
            <HeaderCell key={label} scope="col">
              {label}
            </HeaderCell>
          ))}
        </tr>
      </thead>
      <tbody>
        {ROLES.map((role) => (
          <tr key={role}>
            <HeaderCell scope="row">{role}</HeaderCell>
            {COLUMNS.map(({ scheme, variant, label }) => {
              const ratio = CONTRAST[role][scheme][variant]
              return (
                <td key={label}>
                  {ratio.toFixed(2)} to 1, {verdictOf(ratio)}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-footnote text-neutral-60" id="contrast-table-note">
      Each ratio is measured from the theme&apos;s own stylesheet: the text of a variant on its
      background, in each scheme. Text passes at {MINIMUM_RATIO} to 1. The outlined and the flattened
      variants paint no background, so they give no pair.
    </p>
  </FoundationsPanel>
)
