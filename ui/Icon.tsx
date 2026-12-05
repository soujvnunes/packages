import { createElement } from 'react'
import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
type IconElementName = 'circle' | 'ellipse' | 'g' | 'line' | 'path' | 'polygon' | 'polyline' | 'rect'
export type IconNode = [elementName: IconElementName, attrs: Record<string, string>][]
export const ICON_SIZES = [
  4,
  8,
  12,
  16,
  20,
  24,
  28,
  32,
  36,
  40,
  44,
  48,
  52,
  56,
  60,
  64,
  68,
  72,
  76,
  80,
  84,
  88,
  92,
  96,
  'control',
] as const
export type IconSize = (typeof ICON_SIZES)[number]
const SIZE_CLASSES = {
  4: 'size-4',
  8: 'size-8',
  12: 'size-12',
  16: 'size-16',
  20: 'size-20',
  24: 'size-24',
  28: 'size-28',
  32: 'size-32',
  36: 'size-36',
  40: 'size-40',
  44: 'size-44',
  48: 'size-48',
  52: 'size-52',
  56: 'size-56',
  60: 'size-60',
  64: 'size-64',
  68: 'size-68',
  72: 'size-72',
  76: 'size-76',
  80: 'size-80',
  84: 'size-84',
  88: 'size-88',
  92: 'size-92',
  96: 'size-96',
  control: 'size-(--button-icon-size)',
} satisfies Record<IconSize, string>
const iconVariants = cva('', { variants: { size: SIZE_CLASSES }, defaultVariants: { size: 24 } })
type SvgProps = Omit<React.ComponentProps<'svg'>, 'children'>
type AccessibleName = Pick<React.AriaAttributes, 'aria-label' | 'aria-labelledby'>
type IconProps = SvgProps & { size?: IconSize } & (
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
