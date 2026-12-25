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
type StateOf<Kind extends string, State = PaletteState> = State extends `${Kind}-${infer Name}`
  ? Name
  : never
type AriaState = StateOf<'aria'>
type OneAriaState = {
  [State in AriaState]: Record<State, true> & Partial<Record<Exclude<AriaState, State>, never>>
}[AriaState]
export type PaletteStateful =
  | { data: { state: true | Exclude<StateOf<'data'>, 'true'> }; aria?: never }
  | { aria: OneAriaState; data?: never }
type PaletteProps = Omit<React.ComponentProps<'div'>, 'color'> & {
  color?: PaletteColor | null
  variant?: PaletteVariant | null
  responsive?: boolean | null
  stateful?: PaletteStateful | null
  asChild?: boolean
  'data-slot'?: string
}
const PAINTS = {
  main: {
    ends: 'text-(--palette-main-lightest) light:text-(--palette-main-darkest)',
    layered: 'bg-(--palette-main-darkest) light:bg-(--palette-main-lightest)',
    raised: 'bg-(--palette-main-darker)',
    filled: 'bg-(--palette-main-dark) light:bg-(--palette-main-light)',
    tinted:
      'text-(--palette-main-lighter) light:bg-(--palette-main-lighter) light:text-(--palette-main-darker)',
    bare: 'text-(--palette-main-light) light:text-(--palette-main-dark)',
    outlined: 'border-main',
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
    outlined: 'border-accent',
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
    outlined: 'border-success',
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
    outlined: 'border-warning',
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
    outlined: 'border-error',
    responsive:
      'hover:from-error-10 hover:to-error-10 focus-visible:outline-error-60 active:from-error-20 active:to-error-20',
  },
} satisfies Record<PaletteColor, Record<string, string>>
const STATES = Object.keys(PALETTE_STATES) as readonly PaletteState[]
const EVERY_COLOR: PaletteColor[] = [...PALETTE_COLORS]
const ENDS: PaletteVariant[] = ['layered', 'elevated', 'filled']
const RAISED: PaletteVariant[] = ['elevated', 'tinted']
const BARE: PaletteVariant[] = ['outlined', 'flattened']
const paletteVariants = cva('', {
  variants: {
    color: { main: '', accent: '', success: '', warning: '', error: '' },
    variant: { layered: '', elevated: '', filled: '', outlined: '', tinted: '', flattened: '' },
    responsive: {
      true: 'cursor-pointer bg-linear-to-b from-transparent to-transparent focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 motion-safe:transition-colors',
    },
    stateful: {
      'data-true': '',
      'data-active': '',
      'data-on': '',
      'data-open': '',
      'data-checked': '',
      'aria-selected': '',
      'aria-pressed': '',
      'aria-current': '',
      'aria-checked': '',
      'aria-expanded': '',
    } satisfies Record<PaletteState, ''>,
  },
  compoundVariants: [
    { color: EVERY_COLOR, variant: 'elevated', className: 'light:bg-(--palette-white)' },
    { color: EVERY_COLOR, variant: 'outlined', className: 'border' },
    ...PALETTE_COLORS.flatMap((color) => [
      { color, variant: ENDS, className: PAINTS[color].ends },
      { color, variant: 'layered' as const, className: PAINTS[color].layered },
      { color, variant: RAISED, className: PAINTS[color].raised },
      { color, variant: 'filled' as const, className: PAINTS[color].filled },
      { color, variant: 'tinted' as const, className: PAINTS[color].tinted },
      { color, variant: BARE, className: PAINTS[color].bare },
      { color, variant: 'outlined' as const, className: PAINTS[color].outlined },
    ]),
    ...PALETTE_COLORS.map((color) => ({
      color,
      responsive: true,
      className: PAINTS[color].responsive,
    })),
    ...STATES.map((stateful) => ({
      color: EVERY_COLOR,
      variant: 'outlined' as const,
      stateful,
      className: PALETTE_STATES[stateful].outlined,
    })),
    ...STATES.flatMap((stateful) =>
      PALETTE_COLORS.map((color) => ({ color, stateful, className: PALETTE_STATES[stateful][color] })),
    ),
  ],
})
const isState = (key: string): key is PaletteState => Object.hasOwn(PALETTE_STATES, key)
const stateOf = (stateful: PaletteStateful | null | undefined) => {
  if (!stateful) return undefined
  const attribute = stateful.data
    ? `data-${stateful.data.state}`
    : `aria-${Object.entries(stateful.aria).find(([, carried]) => carried)?.[0]}`
  return isState(attribute) ? attribute : undefined
}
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
  const paint = paletteVariants({ color, variant, responsive, stateful: stateOf(stateful) })
  return (
    <Root
      {...rest}
      data-slot={dataSlot}
      className={cn(paint, className, asChild && classNameOf(children)) || undefined}>
      {children}
    </Root>
  )
}
