import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
import { PALETTE_STATES, type PaletteState } from './paletteStates.js'
export const PALETTE_COLORS = ['main', 'accent', 'success', 'warning', 'error'] as const
export const PALETTE_VARIANTS = [
  'layered',
  'elevated',
  'filled',
  'outlined',
  'tinted',
  'flattened',
] as const
export type PaletteColor = (typeof PALETTE_COLORS)[number]
export type PaletteVariant = (typeof PALETTE_VARIANTS)[number]
type DataValueOf<State> = State extends `data-${infer Value}` ? Value : never
type AriaAttributeOf<State> = State extends `aria-${infer Attribute}-true` ? Attribute : never
type AriaAttribute = AriaAttributeOf<PaletteState>
type VariantPer<Value extends string> = Partial<Record<Value, PaletteVariant>>
type OneAriaAttribute = {
  [Attribute in AriaAttribute]: Record<Attribute, VariantPer<'true' | 'false'>> &
    Partial<Record<Exclude<AriaAttribute, Attribute>, never>>
}[AriaAttribute]
export type PaletteStateful =
  | { data: { state: VariantPer<DataValueOf<PaletteState>> }; aria?: never }
  | { aria: OneAriaAttribute; data?: never }
type VariantOrStateful =
  | { variant?: PaletteVariant | null; stateful?: null }
  | { variant?: null; stateful?: PaletteStateful | null }
type PaletteProps = Omit<React.ComponentProps<'div'>, 'color'> &
  VariantOrStateful & {
    color?: PaletteColor | null
    responsive?: boolean | null
    asChild?: boolean
    'data-slot'?: string
  }
const PAINTS = {
  every: {
    elevated: 'light:bg-(--palette-white)',
    outlined:
      'inset-ring forced-colors:not-focus-visible:not-has-focus-visible:outline-1 forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
  },
  main: {
    ends: 'text-(--palette-main-lightest) light:text-(--palette-main-darkest)',
    layered: 'bg-(--palette-main-darkest) light:bg-(--palette-main-lightest)',
    raised: 'bg-(--palette-main-darker)',
    filled: 'bg-(--palette-main-dark) light:bg-(--palette-main-light)',
    tinted:
      'text-(--palette-main-lighter) light:bg-(--palette-main-lighter) light:text-(--palette-main-darker)',
    bare: 'text-(--palette-main-light) light:text-(--palette-main-dark)',
    outlined: 'inset-ring-main',
    responsive:
      'hover:from-main-10 hover:to-main-10 focus-visible:outline-main-60 active:from-main-20 active:to-main-20',
  },
  accent: {
    ends: 'text-(--palette-accent-lightest) light:text-(--palette-accent-darkest)',
    layered: 'bg-(--palette-accent-darkest) light:bg-(--palette-accent-lightest)',
    raised: 'bg-(--palette-accent-darker)',
    filled: 'bg-(--palette-accent-dark) light:bg-(--palette-accent-light)',
    tinted:
      'text-(--palette-accent-lighter) light:bg-(--palette-accent-lighter) light:text-(--palette-accent-darker)',
    bare: 'text-(--palette-accent-light) light:text-(--palette-accent-dark)',
    outlined: 'inset-ring-accent',
    responsive:
      'hover:from-accent-10 hover:to-accent-10 focus-visible:outline-accent-60 active:from-accent-20 active:to-accent-20',
  },
  success: {
    ends: 'text-(--palette-success-lightest) light:text-(--palette-success-darkest)',
    layered: 'bg-(--palette-success-darkest) light:bg-(--palette-success-lightest)',
    raised: 'bg-(--palette-success-darker)',
    filled: 'bg-(--palette-success-dark) light:bg-(--palette-success-light)',
    tinted:
      'text-(--palette-success-lighter) light:bg-(--palette-success-lighter) light:text-(--palette-success-darker)',
    bare: 'text-(--palette-success-light) light:text-(--palette-success-dark)',
    outlined: 'inset-ring-success',
    responsive:
      'hover:from-success-10 hover:to-success-10 focus-visible:outline-success-60 active:from-success-20 active:to-success-20',
  },
  warning: {
    ends: 'text-(--palette-warning-lightest) light:text-(--palette-warning-darkest)',
    layered: 'bg-(--palette-warning-darkest) light:bg-(--palette-warning-lightest)',
    raised: 'bg-(--palette-warning-darker)',
    filled: 'bg-(--palette-warning-dark) light:bg-(--palette-warning-light)',
    tinted:
      'text-(--palette-warning-lighter) light:bg-(--palette-warning-lighter) light:text-(--palette-warning-darker)',
    bare: 'text-(--palette-warning-light) light:text-(--palette-warning-dark)',
    outlined: 'inset-ring-warning',
    responsive:
      'hover:from-warning-10 hover:to-warning-10 focus-visible:outline-warning-60 active:from-warning-20 active:to-warning-20',
  },
  error: {
    ends: 'text-(--palette-error-lightest) light:text-(--palette-error-darkest)',
    layered: 'bg-(--palette-error-darkest) light:bg-(--palette-error-lightest)',
    raised: 'bg-(--palette-error-darker)',
    filled: 'bg-(--palette-error-dark) light:bg-(--palette-error-light)',
    tinted:
      'text-(--palette-error-lighter) light:bg-(--palette-error-lighter) light:text-(--palette-error-darker)',
    bare: 'text-(--palette-error-light) light:text-(--palette-error-dark)',
    outlined: 'inset-ring-error',
    responsive:
      'hover:from-error-10 hover:to-error-10 focus-visible:outline-error-60 active:from-error-20 active:to-error-20',
  },
}
const EVERY_COLOR: PaletteColor[] = [...PALETTE_COLORS]
const ENDS: PaletteVariant[] = ['layered', 'elevated', 'filled']
const RAISED: PaletteVariant[] = ['elevated', 'tinted']
const BARE: PaletteVariant[] = ['outlined', 'flattened']
const VARIANTS = {
  color: { main: '', accent: '', success: '', warning: '', error: '' },
  variant: { layered: '', elevated: '', filled: '', outlined: '', tinted: '', flattened: '' },
}
const compoundVariantsOf = (paints: (typeof PALETTE_STATES)[PaletteState]) => [
  { color: EVERY_COLOR, variant: 'elevated' as const, className: paints.every.elevated },
  { color: EVERY_COLOR, variant: 'outlined' as const, className: paints.every.outlined },
  ...PALETTE_COLORS.flatMap((color) => [
    { color, variant: ENDS, className: paints[color].ends },
    { color, variant: 'layered' as const, className: paints[color].layered },
    { color, variant: RAISED, className: paints[color].raised },
    { color, variant: 'filled' as const, className: paints[color].filled },
    { color, variant: 'tinted' as const, className: paints[color].tinted },
    { color, variant: BARE, className: paints[color].bare },
    { color, variant: 'outlined' as const, className: paints[color].outlined },
  ]),
]
const paletteVariants = cva('', {
  variants: {
    ...VARIANTS,
    responsive: {
      true: 'cursor-pointer bg-linear-to-b from-transparent to-transparent focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 motion-safe:transition-colors',
    },
  },
  compoundVariants: [
    ...compoundVariantsOf(PAINTS),
    ...PALETTE_COLORS.map((color) => ({
      color,
      responsive: true,
      className: PAINTS[color].responsive,
    })),
  ],
})
const stateVariants = new Map(
  Object.entries(PALETTE_STATES).map(([state, paints]) => [
    state,
    cva('', { variants: VARIANTS, compoundVariants: compoundVariantsOf(paints) }),
  ]),
)
const paintsPer = (
  color: PaletteProps['color'],
  attribute: string,
  variants: VariantPer<string> = {},
) =>
  Object.entries(variants).map(([value, variant]) =>
    stateVariants.get(`${attribute}-${value}`)?.({ color, variant }),
  )
const statePaintsOf = (color: PaletteProps['color'], stateful: PaletteStateful) =>
  stateful.data
    ? paintsPer(color, 'data', stateful.data.state)
    : Object.entries<VariantPer<string> | undefined>(stateful.aria).map(([attribute, variants]) =>
        paintsPer(color, `aria-${attribute}`, variants),
      )
const PaletteSlot = createSlot<HTMLDivElement, Omit<React.ComponentProps<'div'>, 'color'>>('Palette')
export const Palette = ({
  color,
  variant,
  responsive,
  stateful,
  asChild = false,
  'data-slot': dataSlot = 'palette',
  className,
  children,
  ...rest
}: PaletteProps) => {
  const Root = asChild ? PaletteSlot : 'div'
  const paint = paletteVariants({ color, variant, responsive })
  const statePaints = stateful && statePaintsOf(color, stateful)
  return (
    <Root
      {...rest}
      data-slot={dataSlot}
      className={cn(paint, statePaints, className, asChild && classNameOf(children)) || undefined}>
      {children}
    </Root>
  )
}
