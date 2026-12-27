import { Icon, type IconNode } from '../../Icon'
import { Structure } from '../../Structure'
import { Typography } from '../../Typography'
import { DrawnStructure } from './DrawnStructure'
const PLUS: IconNode = [['path', { d: 'M12 5v14M5 12h14', key: 'plus' }]]
type InnerProps = Pick<React.ComponentProps<typeof DrawnStructure>, 'size' | 'data-testid'>
const InnerSquare = (props: InnerProps) => (
  <DrawnStructure shape="square" variant="filled" {...props}>
    <Icon iconNode={PLUS} />
  </DrawnStructure>
)
const InnerWide = ({ children, ...props }: InnerProps & { children: string }) => (
  <DrawnStructure shape="wide" variant="filled" {...props}>
    <Typography asChild variant="label">
      <span>{children}</span>
    </Typography>
  </DrawnStructure>
)
const Unsized = (props: Pick<InnerProps, 'data-testid'>) => (
  <DrawnStructure shape="square" variant="filled" {...props}>
    <Icon iconNode={PLUS} size="xs" />
  </DrawnStructure>
)
const Figure = ({ caption, children }: { caption: string; children: React.ReactNode }) => (
  <figure className="flex w-116 flex-col items-center gap-12 text-center">
    {children}
    <Typography asChild variant="footnote">
      <figcaption>{caption}</figcaption>
    </Typography>
  </figure>
)
export const NestedStructures = () => (
  <div className="flex flex-wrap items-start gap-x-8 gap-y-32 lg:gap-x-32">
    <Figure caption="No size in lg, and no size in that one">
      <DrawnStructure shape="square" size="lg" variant="filled" data-testid="lg">
        <DrawnStructure shape="square" variant="tinted" data-testid="in-lg">
          <InnerSquare data-testid="two-in-lg" />
        </DrawnStructure>
      </DrawnStructure>
    </Figure>
    <Figure caption="No size in md">
      <DrawnStructure shape="square" size="md" variant="tinted" data-testid="md">
        <InnerSquare data-testid="in-md" />
      </DrawnStructure>
    </Figure>
    <Figure caption="Given sm in lg">
      <DrawnStructure shape="square" size="lg" variant="tinted" data-testid="lg-of-given">
        <InnerSquare size="sm" data-testid="given-in-lg" />
      </DrawnStructure>
    </Figure>
    <Figure caption="Given md by a Structure on the same element">
      <Structure asChild size="md">
        <InnerSquare data-testid="given-through-as-child" />
      </Structure>
    </Figure>
    <Figure caption="No size in a standard lg and in its slot">
      <DrawnStructure
        shape="standard"
        size="lg"
        variant="tinted"
        leftSlot={<InnerWide data-testid="slot-of-standard-lg">md</InnerWide>}
        data-testid="standard-lg">
        <InnerWide data-testid="in-standard-lg">md</InnerWide>
      </DrawnStructure>
    </Figure>
    <Figure caption="No size in a standard md">
      <DrawnStructure shape="standard" size="md" variant="tinted" data-testid="standard-md">
        <InnerWide data-testid="in-standard-md">sm</InnerWide>
      </DrawnStructure>
    </Figure>
    <Figure caption="No size in a standard sm, with no step left">
      <DrawnStructure shape="standard" size="sm" variant="tinted" data-testid="standard-sm">
        <Unsized data-testid="in-sm" />
      </DrawnStructure>
    </Figure>
    <Figure caption="No size under a plain element in lg">
      <DrawnStructure shape="square" size="lg" variant="tinted" data-testid="lg-of-plain">
        <span className="inline-flex">
          <Unsized data-testid="under-plain" />
        </span>
      </DrawnStructure>
    </Figure>
    <Figure caption="No size and no parent">
      <Unsized data-testid="alone" />
    </Figure>
  </div>
)
