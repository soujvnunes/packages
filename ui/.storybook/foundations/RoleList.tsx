import { PALETTE_COLORS, Palette, type PaletteColor } from '../../Palette'
import { Structure } from '../../Structure'
import { Example } from './Example'
import { LayerElement } from './LayerElement'
import { LayerName } from './LayerName'
const USES = {
  main: 'What the page wants done, such as its one call to action.',
  accent: 'The alternative beside it, or something to notice.',
  success: 'Something done or accepted.',
  warning: 'Something that needs attention before it fails.',
  error: 'Something that failed or was refused.',
} satisfies Record<PaletteColor, string>
export const RoleList = () => (
  <Example label="The five roles and what each is for">
    <ul className="flex flex-col gap-12">
      {PALETTE_COLORS.map((color) => (
        <Palette key={color} asChild color={color} variant="layered">
          <Structure asChild shape="standard" size="lg">
            <li className="flex lg:flex-row lg:items-center">
              <LayerName className="lg:w-188">{color} layered</LayerName>
              <p className="lg:flex-1">{USES[color]}</p>
              <Palette asChild color={color} variant="elevated">
                <Structure asChild shape="standard">
                  <div className="flex w-full flex-row items-center lg:w-356">
                    <LayerName className="lg:flex-1">elevated</LayerName>
                    <LayerElement color={color} variant="filled" className="flex-1">
                      filled
                    </LayerElement>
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
