import { cn } from '../../cn'
import { PALETTE_COLORS, Palette, type PaletteColor, type PaletteVariant } from '../../Palette'
import { Structure } from '../../Structure'
import { Typography } from '../../Typography'
import { Example } from './Example'
import { LayerName } from './LayerName'
import { ALPHAS } from './roles'
const STEPS = [100, 80, 60, 40, 20, 10] as const
type StepRowProps = { color: PaletteColor; ground: Extract<PaletteVariant, 'layered' | 'elevated'> }
const StepRow = ({ color, ground }: StepRowProps) => (
  <ul className="flex w-full gap-4 lg:flex-1">
    {STEPS.map((step) => (
      <li key={step} className="flex flex-1 flex-col gap-4 text-center">
        <span
          role="img"
          aria-label={`${color} at ${step} on ${ground}`}
          className={cn('h-40 rounded-8', ALPHAS[color][step])}
        />
        <Typography asChild variant="footnote">
          <span aria-hidden>{step}</span>
        </Typography>
      </li>
    ))}
  </ul>
)
export const AlphaSteps = () => (
  <Example label="The five roles at the six steps">
    <ul className="flex flex-col gap-12">
      {PALETTE_COLORS.map((color) => (
        <Palette key={color} asChild color={color} variant="layered">
          <Structure asChild shape="standard" size="lg">
            <li className="flex lg:flex-row lg:items-center">
              <LayerName className="lg:w-188">{color} layered</LayerName>
              <StepRow color={color} ground="layered" />
              <Palette asChild color={color} variant="elevated">
                <Structure asChild shape="standard">
                  <div className="flex w-full lg:flex-1">
                    <LayerName>elevated</LayerName>
                    <StepRow color={color} ground="elevated" />
                  </div>
                </Structure>
              </Palette>
            </li>
          </Structure>
        </Palette>
      ))}
    </ul>
  </Example>
)
