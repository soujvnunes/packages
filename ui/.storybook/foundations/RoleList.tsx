import { PALETTE_COLORS, Palette, type PaletteColor } from '../../Palette'
import { Structure } from '../../Structure'
import { Typography } from '../../Typography'
import { FoundationsPanel } from './FoundationsPanel'
const USES = {
  main: 'What the page wants done, such as its one call to action.',
  accent: 'The alternative beside it, or something to notice.',
  success: 'Something done or accepted.',
  warning: 'Something that needs attention before it fails.',
  error: 'Something that failed or was refused.',
} satisfies Record<PaletteColor, string>
export const RoleList = () => (
  <FoundationsPanel label="The five roles and what each is for">
    <dl className="flex flex-col gap-12">
      {PALETTE_COLORS.map((color) => (
        <div
          key={color}
          className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:gap-16">
          <Structure asChild shape="wide" size="sm" align="center" className="lg:w-116">
            <Palette asChild color={color} variant="filled">
              <Typography asChild variant="legend">
                <dt>{color}</dt>
              </Typography>
            </Palette>
          </Structure>
          <dd>{USES[color]}</dd>
        </div>
      ))}
    </dl>
  </FoundationsPanel>
)
