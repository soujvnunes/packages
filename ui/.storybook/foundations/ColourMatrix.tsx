import { PALETTE } from './roles'
type Role = keyof typeof PALETTE.tones
type Tone = keyof (typeof PALETTE.tones)[Role]
const ROLES = Object.keys(PALETTE.tones) as readonly Role[]
const TONES = Object.keys(PALETTE.tones.main) as readonly Tone[]
const TEXT_STATES = ['disabled', 'default', 'focused'] as const
const DOT_CLASSES: Record<(typeof TEXT_STATES)[number], string> = {
  disabled: 'size-8 rounded-full bg-neutral-60',
  default: 'size-8 rounded-full bg-neutral',
  focused: 'size-8 rounded-full bg-neutral outline-2 outline-offset-2 outline-neutral',
}
export const ColourMatrix = () => (
  <div
    aria-label="Each role's base and six tones"
    className="sb-unstyled flex flex-col gap-12 overflow-x-auto rounded-16 bg-surface p-16 text-body text-neutral"
    role="region"
    tabIndex={0}>
    <table aria-describedby="colour-matrix-note" className="border-separate border-spacing-8">
      <thead>
        <tr>
          <th className="text-start text-legend" scope="col">
            Role
          </th>
          {TONES.map((tone) => (
            <th key={tone} className="text-start text-legend" scope="col">
              {tone}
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
            {TONES.map((tone) => (
              <td key={tone}>
                <div
                  aria-label={`${role} ${tone}`}
                  className="flex h-40 items-center justify-center gap-8 rounded-8 border border-neutral-20 px-12"
                  data-tone={tone === 'base' ? role : undefined}
                  role="img"
                  style={{ background: PALETTE.tones[role][tone] }}>
                  {tone === 'base' &&
                    TEXT_STATES.map((state) => <span key={state} className={DOT_CLASSES[state]} />)}
                </div>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-footnote text-neutral-60" id="colour-matrix-note">
      The base swatch carries the role as its tone, and its three dots are neutral text in the disabled,
      default and focused state, so they read the role&apos;s on colour.
    </p>
  </div>
)
