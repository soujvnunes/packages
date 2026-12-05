import { Fragment, createElement, isValidElement } from 'react'
import { createSlot, createSlottable } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
export const BUTTON_SIZES = ['sm', 'md', 'lg'] as const
export const BUTTON_KINDS = ['text', 'icon', 'card', 'fullWidth'] as const
export const BUTTON_TONES = ['main', 'accent', 'success', 'warning', 'error'] as const
export type ButtonSize = (typeof BUTTON_SIZES)[number]
export type ButtonKind = (typeof BUTTON_KINDS)[number]
export type ButtonTone = (typeof BUTTON_TONES)[number]
type ItemSide = 'start' | 'end'
type Inset = 'label' | 'item' | 'none'
type ButtonProps = React.ComponentProps<'button'> & {
  size?: ButtonSize
  kind?: ButtonKind
  tone?: ButtonTone
  startItem?: React.ReactNode
  endItem?: React.ReactNode
  asChild?: boolean
  stateful?: boolean
  interactive?: boolean
  'data-slot'?: string
}
const HOVER_CLASSES = {
  main: 'hover:bg-(--button-main-background-color--hover)',
  accent: 'hover:bg-(--button-accent-background-color--hover)',
  success: 'hover:bg-(--button-success-background-color--hover)',
  warning: 'hover:bg-(--button-warning-background-color--hover)',
  error: 'hover:bg-(--button-error-background-color--hover)',
} satisfies Record<ButtonTone, string>
const PRESSED_CLASSES = {
  main: 'aria-pressed:bg-(--button-main-background-color--hover) aria-selected:bg-(--button-main-background-color--hover) data-[state=active]:bg-(--button-main-background-color--hover)',
  accent:
    'aria-pressed:bg-(--button-accent-background-color--hover) aria-selected:bg-(--button-accent-background-color--hover) data-[state=active]:bg-(--button-accent-background-color--hover)',
  success:
    'aria-pressed:bg-(--button-success-background-color--hover) aria-selected:bg-(--button-success-background-color--hover) data-[state=active]:bg-(--button-success-background-color--hover)',
  warning:
    'aria-pressed:bg-(--button-warning-background-color--hover) aria-selected:bg-(--button-warning-background-color--hover) data-[state=active]:bg-(--button-warning-background-color--hover)',
  error:
    'aria-pressed:bg-(--button-error-background-color--hover) aria-selected:bg-(--button-error-background-color--hover) data-[state=active]:bg-(--button-error-background-color--hover)',
} satisfies Record<ButtonTone, string>
const DISABLED_CLASSES = {
  none: 'disabled:text-(--color-neutral-60) aria-disabled:text-(--color-neutral-60)',
  main: 'disabled:text-(--color-main-text-60) aria-disabled:text-(--color-main-text-60)',
  accent: 'disabled:text-(--color-accent-text-60) aria-disabled:text-(--color-accent-text-60)',
  success: 'disabled:text-(--color-success-text-60) aria-disabled:text-(--color-success-text-60)',
  warning: 'disabled:text-(--color-warning-text-60) aria-disabled:text-(--color-warning-text-60)',
  error: 'disabled:text-(--color-error-text-60) aria-disabled:text-(--color-error-text-60)',
} satisfies Record<ButtonTone | 'none', string>
const buttonVariants = cva('box-border gap-(--button-gap) border text-label uppercase', {
  variants: {
    size: { sm: 'button-size-sm', md: 'button-size-md', lg: 'button-size-lg' },
    kind: {
      text: 'inline-flex min-h-(--button-height) items-center justify-center rounded-(--button-radius)',
      icon: 'inline-flex size-(--button-height) items-center justify-center rounded-(--button-radius)',
      card: 'inline-flex flex-col items-start rounded-(--button-card-radius) p-(--button-card-p) text-start',
      fullWidth:
        'flex min-h-(--button-height) w-full items-center justify-center rounded-(--button-radius)',
    },
    inset: { label: 'px-(--button-px)', item: 'px-(--button-item-px)', none: '' },
    tone: {
      none: 'border-transparent text-(--button-text-color)',
      main: 'border-(--button-main-border-color) bg-(--button-main-background-color) text-(--button-main-text-color)',
      accent:
        'border-(--button-accent-border-color) bg-(--button-accent-background-color) text-(--button-accent-text-color)',
      success:
        'border-(--button-success-border-color) bg-(--button-success-background-color) text-(--button-success-text-color)',
      warning:
        'border-(--button-warning-border-color) bg-(--button-warning-background-color) text-(--button-warning-text-color)',
      error:
        'border-(--button-error-border-color) bg-(--button-error-background-color) text-(--button-error-text-color)',
    },
    interactive: {
      true: 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:pointer-events-none aria-disabled:pointer-events-none motion-safe:transition-colors',
      false: 'pointer-events-none',
    },
    stateful: { true: '', false: '' },
  },
  compoundVariants: [
    ...(['none', ...BUTTON_TONES] as const).map((tone) => ({
      interactive: true,
      tone,
      className: DISABLED_CLASSES[tone],
    })),
    ...BUTTON_TONES.map((tone) => ({ interactive: true, tone, className: HOVER_CLASSES[tone] })),
    ...BUTTON_TONES.map((tone) => ({
      interactive: true,
      stateful: true,
      tone,
      className: PRESSED_CLASSES[tone],
    })),
    {
      interactive: true,
      stateful: true,
      tone: 'none',
      className:
        'aria-pressed:bg-(--color-neutral-10) aria-selected:bg-(--color-neutral-10) data-[state=active]:bg-(--color-neutral-10)',
    },
  ],
})
const itemVariants = cva('shrink-0', {
  variants: {
    side: { start: '', end: '' },
    spread: { true: '', false: '' },
    twin: { true: 'invisible', false: '' },
  },
  compoundVariants: [
    { spread: true, side: 'start', className: 'me-auto' },
    { spread: true, side: 'end', className: 'ms-auto' },
  ],
})
const TWINNED_KINDS = { text: true, icon: false, card: false, fullWidth: true } satisfies Record<
  ButtonKind,
  boolean
>
const SPREAD_KINDS = { text: false, icon: false, card: false, fullWidth: true } satisfies Record<
  ButtonKind,
  boolean
>
const INSETS = {
  text: { items: 'item', bare: 'label' },
  icon: { items: 'none', bare: 'none' },
  card: { items: 'none', bare: 'none' },
  fullWidth: { items: 'item', bare: 'label' },
} satisfies Record<ButtonKind, Record<'items' | 'bare', Inset>>
type FocusProps = { href?: unknown }
const TAKES_FOCUS = {
  a: (props: FocusProps) => props.href !== undefined,
  button: () => true,
  input: () => true,
  select: () => true,
  textarea: () => true,
} satisfies Record<string, (props: FocusProps) => boolean>
const isFocusTag = (tag: unknown): tag is keyof typeof TAKES_FOCUS =>
  typeof tag === 'string' && Object.hasOwn(TAKES_FOCUS, tag)
const takesFocus = (child: React.ReactNode) =>
  isValidElement<FocusProps>(child) &&
  (child.props.href !== undefined || (isFocusTag(child.type) && TAKES_FOCUS[child.type](child.props)))
const classNameOf = (child: React.ReactNode) =>
  isValidElement<{ className?: string }>(child) ? child.props.className : undefined
const ButtonSlot = createSlot<HTMLButtonElement, React.ComponentProps<'button'>>('Button')
const ButtonSlottable = createSlottable('Button')
const ItemSlot = createSlot('ButtonItem')
const rendersNothing = (item: React.ReactNode) =>
  item === undefined || item === null || typeof item === 'boolean' || item === ''
const isSlottable = (item: React.ReactNode): item is React.ReactElement<object> =>
  isValidElement(item) && item.type !== Fragment
type ItemProps = { side: ItemSide; kind: ButtonKind; twin: boolean; item: React.ReactNode }
const twinOf = (item: React.ReactNode) =>
  isSlottable(item) ? createElement(item.type, { ...item.props, id: undefined, ref: undefined }) : item
const Item = ({ side, kind, twin, item }: ItemProps) => {
  const className = itemVariants({ side, spread: SPREAD_KINDS[kind], twin })
  if (!twin && isSlottable(item)) {
    return <ItemSlot className={className}>{item}</ItemSlot>
  }
  return (
    <span data-slot={`button-${side}-item`} aria-hidden={twin || undefined} className={className}>
      {twin ? twinOf(item) : item}
    </span>
  )
}
const itemsOf = (kind: ButtonKind, startItem: React.ReactNode, endItem: React.ReactNode) => {
  const start = rendersNothing(startItem) ? null : startItem
  const end = rendersNothing(endItem) ? null : endItem
  const twinned = TWINNED_KINDS[kind]
  const startTwin = twinned && start === null ? end : null
  const endTwin = twinned && end === null ? start : null
  return {
    hasItems: start !== null || end !== null,
    leading:
      (start ?? startTwin) === null ? null : (
        <Item side="start" kind={kind} twin={start === null} item={start ?? startTwin} />
      ),
    trailing:
      (end ?? endTwin) === null ? null : (
        <Item side="end" kind={kind} twin={end === null} item={end ?? endTwin} />
      ),
  }
}
export const Button = ({
  size = 'md',
  kind = 'text',
  tone,
  startItem,
  endItem,
  asChild = false,
  stateful = false,
  interactive = true,
  type,
  'data-slot': dataSlot = 'button',
  className,
  children,
  ...rest
}: ButtonProps) => {
  const { hasItems, leading, trailing } = itemsOf(kind, startItem, endItem)
  const variantClasses = buttonVariants({
    size,
    kind,
    inset: INSETS[kind][hasItems ? 'items' : 'bare'],
    tone: tone ?? 'none',
    interactive,
    stateful,
  })
  if (asChild) {
    return (
      <ButtonSlot
        type={type}
        tabIndex={!interactive && takesFocus(children) ? -1 : undefined}
        {...rest}
        data-slot={dataSlot}
        className={cn(variantClasses, className, classNameOf(children))}>
        {leading}
        <ButtonSlottable>{children}</ButtonSlottable>
        {trailing}
      </ButtonSlot>
    )
  }
  return (
    <button
      type={type ?? 'button'}
      tabIndex={interactive ? undefined : -1}
      {...rest}
      data-slot={dataSlot}
      className={cn(variantClasses, className)}>
      {leading}
      {children}
      {trailing}
    </button>
  )
}
