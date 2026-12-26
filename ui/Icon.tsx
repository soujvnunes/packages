import { createElement } from 'react'
import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
type IconElementName = 'circle' | 'ellipse' | 'g' | 'line' | 'path' | 'polygon' | 'polyline' | 'rect'
export type IconNode = [elementName: IconElementName, attrs: Record<string, string>][]
export const ICON_SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
type NamedSize = (typeof ICON_SIZES)[number]
const LINE_CLASSES = {
  xs: 'size-(--text-label--line-height)',
  sm: 'size-(--text-body--line-height)',
  md: 'size-(--text-heading--line-height)',
  lg: 'size-(--text-headline--line-height)',
  xl: 'size-(--text-display--line-height)',
} satisfies Record<NamedSize, string>
const iconVariants = cva('size-(--ui-parent-icon-size,1lh)', { variants: { size: LINE_CLASSES } })
type SvgProps = Omit<React.ComponentProps<'svg'>, 'children'>
type AccessibleName = Pick<React.AriaAttributes, 'aria-label' | 'aria-labelledby'>
type IconProps = SvgProps & { size?: NamedSize } & (
    | { asChild?: false; iconNode: IconNode; children?: never }
    | { asChild: true; iconNode?: never; children: React.ReactElement<AccessibleName> }
  )
const IconSlot = createSlot<SVGSVGElement, React.SVGProps<SVGSVGElement>>('Icon')
const nameOf = ({ 'aria-label': label, 'aria-labelledby': labelledBy }: AccessibleName) =>
  [labelledBy, label].find(Boolean)
const accessibilityOf = (name: string | undefined) => (name ? { role: 'img' } : { 'aria-hidden': true })
const renderNode = ([elementName, { key, ...attrs }]: IconNode[number]) =>
  createElement(elementName, {
    key: key ?? JSON.stringify(attrs),
    vectorEffect: 'non-scaling-stroke',
    ...attrs,
  })
export const Icon = ({ size, asChild, iconNode, children, className, ...rest }: IconProps) => {
  const name = [nameOf(rest), asChild ? nameOf(children.props) : undefined].find(Boolean)
  const rootProps = {
    ...accessibilityOf(name),
    'data-slot': 'icon',
    className: cn(iconVariants({ size }), className),
  }
  if (asChild) {
    return (
      <IconSlot {...rest} {...rootProps}>
        {children}
      </IconSlot>
    )
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
      {...rootProps}>
      {iconNode.map(renderNode)}
    </svg>
  )
}
