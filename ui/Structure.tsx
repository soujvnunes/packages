import { Fragment, createElement, isValidElement } from 'react'
import { createSlot, createSlottable } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
import { rendersNothing } from './rendersNothing.js'
export const STRUCTURE_SHAPES = ['square', 'wide', 'standard'] as const
export const STRUCTURE_SIZES = ['sm', 'md', 'lg'] as const
export const STRUCTURE_ALIGNS = ['left', 'center', 'right'] as const
export type StructureShape = (typeof STRUCTURE_SHAPES)[number]
export type StructureSize = (typeof STRUCTURE_SIZES)[number]
export type StructureAlign = (typeof STRUCTURE_ALIGNS)[number]
type StructureProps = React.ComponentProps<'button'> & {
  shape?: StructureShape | null
  size?: StructureSize | null
  align?: StructureAlign | null
  leftSlot?: React.ReactNode
  rightSlot?: React.ReactNode
  asChild?: boolean
  'data-slot'?: string
}
const EVERY_SHAPE: StructureShape[] = [...STRUCTURE_SHAPES]
type Filled = 'none' | 'left' | 'right' | 'both'
const SLOTTED: Filled[] = ['left', 'right', 'both']
const structureVariants = cva('', {
  variants: {
    shape: {
      square: 'size-(--structure-height) shrink-0 justify-center',
      wide: 'min-h-(--structure-height)',
      standard:
        'standard-parent flex-col items-start rounded-(--structure-standard-radius) p-(--structure-p) text-start',
    },
    size: { sm: 'structure-size-sm', md: 'structure-size-md', lg: 'structure-size-lg' },
    align: { left: '', center: '', right: '' },
    filled: { none: '', left: '', right: '', both: '' },
    centred: { true: '', false: '' },
    sized: { true: '', false: '' },
  },
  compoundVariants: [
    { shape: EVERY_SHAPE, className: 'inline-flex gap-(--structure-gap)' },
    { shape: EVERY_SHAPE, sized: false, className: 'structure-nested' },
    {
      shape: ['square', 'wide'],
      className: 'structure-parent items-center rounded-(--structure-radius)',
    },
    { shape: 'wide', filled: 'none', className: 'px-(--structure-px)' },
    { shape: 'wide', filled: SLOTTED, className: 'px-(--structure-slot-px)' },
    { shape: 'wide', filled: 'right', centred: false, className: 'ps-(--structure-px)' },
    { shape: 'wide', filled: 'left', centred: false, className: 'pe-(--structure-px)' },
    { shape: ['square', 'wide'], align: 'left', className: 'justify-start' },
    { shape: ['square', 'wide'], align: 'center', className: 'justify-center' },
    { shape: ['square', 'wide'], align: 'right', className: 'justify-end' },
    { shape: 'standard', align: 'center', className: 'items-center text-center' },
    { shape: 'standard', align: 'right', className: 'items-end text-end' },
    { shape: 'wide', filled: ['left', 'both'], className: '*:first:shrink-0' },
    { shape: 'wide', filled: SLOTTED, className: '*:last:ms-auto *:last:shrink-0' },
    {
      shape: 'wide',
      filled: ['left', 'both'],
      align: ['center', 'right'],
      className: '*:first:me-auto',
    },
    { shape: 'wide', filled: SLOTTED, align: 'right', className: '*:last:ms-0' },
    {
      shape: 'wide',
      filled: 'both',
      centred: true,
      className: 'relative justify-start *:first:absolute',
    },
  ],
})
const stackVariants = cva('slots-parent grid *:col-span-full *:row-start-1', {
  variants: { side: { left: '', right: 'items-center justify-items-end' } },
})
const twinVariants = cva('invisible', {
  variants: {
    side: { left: 'order-first me-auto shrink-0', right: '' },
    holds: { text: '', element: 'slots-parent', stack: stackVariants() },
  },
})
const StructureSlot = createSlot<HTMLButtonElement, React.ComponentProps<'button'>>('Structure')
const StructureSlottable = createSlottable('Structure')
const isElement = (node: React.ReactNode): node is React.ReactElement<object> =>
  isValidElement(node) && node.type !== Fragment
const copyOf = (node: React.ReactNode) =>
  isElement(node) ? createElement(node.type, { ...node.props, id: undefined, ref: undefined }) : node
type SideProps = { side: 'left' | 'right'; node: React.ReactNode }
const Side = ({ side, node }: SideProps) =>
  isElement(node) ? node : <span data-slot={`${side}-slot`}>{node}</span>
const EmptySide = ({ side }: Pick<SideProps, 'side'>) => (
  <span data-slot={`${side}-slot`} aria-hidden className="hidden" />
)
type TwinProps = Pick<SideProps, 'side'> &
  Pick<React.ComponentProps<'fieldset'>, 'children'> &
  Required<Pick<VariantProps<typeof twinVariants>, 'holds'>>
const Twin = ({ side, holds, children }: TwinProps) => (
  <fieldset data-slot={`${side}-slot`} disabled aria-hidden className={twinVariants({ side, holds })}>
    {children}
  </fieldset>
)
const LoneTwin = ({ side, node }: SideProps) => (
  <Twin side={side} holds={isElement(node) ? 'element' : 'text'}>
    {copyOf(node)}
  </Twin>
)
const CentredTrail = ({ left, right }: Record<'left' | 'right', React.ReactNode>) => {
  if (rendersNothing(right)) return <LoneTwin side="right" node={left} />
  const leftCopy = rendersNothing(left) ? null : <Side side="left" node={copyOf(left)} />
  return (
    <>
      {leftCopy === null ? (
        <LoneTwin side="left" node={right} />
      ) : (
        <Twin side="left" holds="stack">
          {leftCopy}
          <Side side="right" node={copyOf(right)} />
        </Twin>
      )}
      <span data-slot="right-slot" className={stackVariants({ side: 'right' })}>
        <Side side="right" node={right} />
        {leftCopy !== null && (
          <Twin side="right" holds="stack">
            {leftCopy}
          </Twin>
        )}
      </span>
    </>
  )
}
const filledOf = (left: React.ReactNode, right: React.ReactNode): Filled => {
  if (left === null) return right === null ? 'none' : 'right'
  return right === null ? 'left' : 'both'
}
const sidesOf = ({
  shape,
  centred,
  leftSlot,
  rightSlot,
}: Pick<StructureProps, 'shape' | 'leftSlot' | 'rightSlot'> & { centred: boolean }) => {
  const left = rendersNothing(leftSlot) ? null : <Side side="left" node={leftSlot} />
  const right = rendersNothing(rightSlot) ? null : <Side side="right" node={rightSlot} />
  const filled = filledOf(left, right)
  if (filled === 'none') return { filled, leading: null, trailing: null }
  if (shape === 'wide' && centred) {
    const leading = left && (
      <span data-slot="left-slot" className={stackVariants({ side: 'left' })}>
        {left}
      </span>
    )
    return { filled, leading, trailing: <CentredTrail left={leftSlot} right={rightSlot} /> }
  }
  if (shape === 'wide') {
    const trailing = (
      <>
        {left === null && <EmptySide side="left" />}
        {right ?? <EmptySide side="right" />}
      </>
    )
    return { filled, leading: left, trailing }
  }
  if (shape !== 'standard') return { filled, leading: left, trailing: right }
  const row = (
    <span
      data-slot="slots"
      className={cn('slots-parent flex items-center gap-(--structure-gap) self-stretch', {
        'justify-between': left !== null,
        'justify-end': left === null,
      })}>
      {left}
      {right}
    </span>
  )
  return { filled, leading: row, trailing: null }
}
type NestedProps = {
  asChild?: boolean
  children?: React.ReactNode | ((...args: unknown[]) => React.ReactNode)
}
const placeSides = (
  node: React.ReactNode,
  leading: React.ReactNode,
  trailing: React.ReactNode,
): React.ReactNode[] => {
  if (!isValidElement<NestedProps>(node)) {
    if (leading === null && trailing === null) return [node]
    return [leading, <StructureSlottable key="content">{node}</StructureSlottable>, trailing]
  }
  const { asChild, children } = node.props
  if (typeof children === 'function') {
    const withSides = (...args: unknown[]) => {
      const returned = children(...args)
      return createElement(
        SidedContent,
        { leading, trailing, returned },
        isValidElement<React.PropsWithChildren>(returned) ? returned.props.children : undefined,
      )
    }
    return [
      createElement(node.type, { ...node.props, key: node.key ?? undefined, children: withSides }),
    ]
  }
  if (leading === null && trailing === null && rendersNothing(children)) return [node]
  const inner = asChild ? placeSides(children, leading, trailing) : [leading, children, trailing]
  return [createElement(node.type, { ...node.props, key: node.key ?? undefined }, ...inner)]
}
type SidedContentProps = React.ComponentProps<'button'> &
  Record<'leading' | 'trailing' | 'returned', React.ReactNode>
const SidedContent = ({
  leading,
  trailing,
  returned,
  className,
  children,
  ...merged
}: SidedContentProps) => {
  const content =
    isValidElement<object>(returned) && children !== undefined
      ? createElement(returned.type, { ...returned.props, key: returned.key ?? undefined }, children)
      : returned
  if (className === undefined && Object.keys(merged).length === 0) {
    return (
      <>
        {leading}
        {content}
        {trailing}
      </>
    )
  }
  if (rendersNothing(returned)) return null
  return createElement(
    StructureSlot,
    { ...merged, className: cn(className, classNameOf(returned)) || undefined },
    ...placeSides(content, leading, trailing),
  )
}
export const Structure = ({
  shape,
  size,
  align,
  leftSlot,
  rightSlot,
  asChild = false,
  type,
  'data-slot': dataSlot = 'structure',
  className,
  children,
  ...rest
}: StructureProps) => {
  const centred = align === 'center'
  const { filled, leading, trailing } = sidesOf({ shape, centred, leftSlot, rightSlot })
  const sized = Boolean(size)
  const structure = structureVariants({ shape, size, align, filled, centred, sized })
  if (asChild) {
    const slotProps = {
      type,
      ...rest,
      'data-slot': dataSlot,
      className: cn(structure, className, classNameOf(children)) || undefined,
    }
    return createElement(StructureSlot, slotProps, ...placeSides(children, leading, trailing))
  }
  return (
    <button
      type={type ?? 'button'}
      {...rest}
      data-slot={dataSlot}
      className={cn(structure, className) || undefined}>
      {leading}
      {children}
      {trailing}
    </button>
  )
}
