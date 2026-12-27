import { Palette, type PaletteColor, type PaletteVariant } from '../../Palette'
import { Structure } from '../../Structure'
import { LayerElement } from './LayerElement'
import { LayerName } from './LayerName'
type VariantBarProps = { color: PaletteColor; companion?: PaletteColor }
export const VariantBar = ({ color, companion }: VariantBarProps) => {
  const elementOf = (variant: Exclude<PaletteVariant, 'layered' | 'elevated'>) => (
    <LayerElement color={color} variant={variant} className="lg:flex-1">
      {variant}
    </LayerElement>
  )
  return (
    <Palette asChild color={color} variant="layered">
      <Structure asChild shape="standard" size="lg">
        <section
          aria-label={color}
          className="grid w-full grid-cols-2 items-center lg:flex lg:flex-row lg:flex-wrap">
          <LayerName className="max-lg:col-span-full lg:flex-1">{color} layered</LayerName>
          {elementOf('filled')}
          {elementOf('tinted')}
          {elementOf('outlined')}
          {elementOf('flattened')}
          <Palette asChild color={color} variant="elevated">
            <Structure asChild shape="standard">
              <div className="col-span-full grid w-full grid-cols-2 items-center lg:flex lg:flex-row lg:flex-wrap">
                <LayerName className="max-lg:col-span-full lg:flex-1">elevated</LayerName>
                {elementOf('filled')}
                {elementOf('tinted')}
                {companion && (
                  <LayerElement
                    color={companion}
                    variant="tinted"
                    className="max-lg:col-span-full lg:flex-1">
                    {companion} tinted
                  </LayerElement>
                )}
                {elementOf('outlined')}
                {elementOf('flattened')}
              </div>
            </Structure>
          </Palette>
        </section>
      </Structure>
    </Palette>
  )
}
