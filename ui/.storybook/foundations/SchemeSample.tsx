import { Palette } from '../../Palette'
import { Structure } from '../../Structure'
import { Example } from './Example'
import { LayerName } from './LayerName'
export const SchemeSample = () => (
  <Example label="A Palette in the scheme your system asks for">
    <Palette asChild color="accent" variant="layered">
      <Structure asChild shape="standard" size="lg">
        <div className="flex">
          <LayerName>accent layered</LayerName>
          <Palette asChild color="accent" variant="filled">
            <Structure asChild shape="standard">
              <div className="flex self-stretch">
                <LayerName>filled</LayerName>
                <p>
                  <span className="light:hidden">Your system asks for the dark scheme.</span>
                  <span className="hidden light:inline">Your system asks for the light scheme.</span>
                </p>
              </div>
            </Structure>
          </Palette>
        </div>
      </Structure>
    </Palette>
  </Example>
)
