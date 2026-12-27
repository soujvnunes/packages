import { Icon, type IconNode } from '../../Icon'
import { STRUCTURE_SHAPES, STRUCTURE_SIZES, type StructureShape } from '../../Structure'
import { DrawnStructure } from './DrawnStructure'
import { QuietText } from './QuietText'
import { ScrollingExample } from './ScrollingExample'
import { STRUCTURE_RADII } from './structureRadii'
const CAR: IconNode = [
  ['path', { d: 'M4 16v-4l2-5h12l2 5v4zM4 12h16', key: 'body' }],
  ['circle', { cx: '8', cy: '17', r: '2', key: 'front' }],
  ['circle', { cx: '16', cy: '17', r: '2', key: 'back' }],
]
const SHAPES = {
  square: { use: 'A button that holds one icon.', drawn: {} },
  wide: { use: 'A chip, a button, an input or a bar: one row, as wide as what it holds.', drawn: {} },
  standard: {
    use: 'A card or a message: a column, as high as what it holds.',
    drawn: { align: 'left', leftSlot: <Icon iconNode={CAR} /> },
  },
} as const satisfies Record<
  StructureShape,
  { use: string; drawn: Pick<React.ComponentProps<typeof DrawnStructure>, 'align' | 'leftSlot'> }
>
export const DrawnShapes = () => (
  <ScrollingExample gap={24} label="The three shapes at the three sizes">
    {STRUCTURE_SHAPES.map((shape) => (
      <figure key={shape} className="flex flex-col gap-12">
        <figcaption className="flex flex-col gap-4">
          <span className="text-legend">{shape}</span>
          <span>{SHAPES[shape].use}</span>
          <QuietText>
            Corners at sm, md and lg: {Object.values(STRUCTURE_RADII.default[shape]).join(', ')}
          </QuietText>
        </figcaption>
        <span className="flex flex-wrap items-center gap-8">
          {STRUCTURE_SIZES.map((size) => (
            <DrawnStructure
              key={size}
              shape={shape}
              size={size}
              variant="filled"
              data-testid={`${shape}-${size}`}
              {...SHAPES[shape].drawn}>
              {size}
            </DrawnStructure>
          ))}
        </span>
      </figure>
    ))}
  </ScrollingExample>
)
