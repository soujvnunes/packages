import { isValidElement, useId } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
import { rendersNothing } from './rendersNothing.js'
type FieldControl = {
  id: string
  'aria-describedby': string | undefined
  'aria-invalid': true | undefined
}
type FieldProps = Omit<React.ComponentProps<'div'>, 'children'> & {
  label: React.ReactNode
  hint?: React.ReactNode
  error?: React.ReactNode
  startItem?: React.ReactNode
  endItem?: React.ReactNode
  children: (control: FieldControl) => React.ReactNode
}
type FieldItemProps = { side: 'start' | 'end'; item: React.ReactNode }
const fieldVariants = cva('flex flex-col gap-4 text-(--field-text-color)')
const rowVariants = cva(
  'field-parent flex min-h-64 items-center gap-12 rounded-32 bg-(--field-background-color) p-12 inset-ring inset-ring-(--field-border-color)',
)
const messageVariants = cva('px-12 text-footnote', {
  variants: { invalid: { true: 'text-error-text', false: '' } },
  defaultVariants: { invalid: false },
})
const FieldItem = ({ side, item }: FieldItemProps) => {
  if (rendersNothing(item)) return null
  if (isValidElement(item)) return item
  return (
    <span data-slot={`field-${side}-item`} className="shrink-0">
      {item}
    </span>
  )
}
export const Field = ({
  label,
  hint,
  error,
  startItem,
  endItem,
  className,
  children,
  ...rest
}: FieldProps) => {
  const id = useId()
  const invalid = !rendersNothing(error)
  const message = invalid ? error : hint
  const messageId = `${id}-message`
  const control: FieldControl = {
    id: `${id}-control`,
    'aria-describedby': rendersNothing(message) ? undefined : messageId,
    'aria-invalid': invalid || undefined,
  }
  return (
    <div
      {...rest}
      data-slot="field"
      data-invalid={invalid || undefined}
      className={cn(fieldVariants(), className)}>
      <label data-slot="field-label" htmlFor={control.id} className="px-12 text-legend">
        {label}
      </label>
      <div data-slot="field-row" className={rowVariants()}>
        <FieldItem side="start" item={startItem} />
        {children(control)}
        <FieldItem side="end" item={endItem} />
      </div>
      <div
        id={messageId}
        data-slot="field-message"
        aria-live="polite"
        className={messageVariants({ invalid })}>
        {message}
      </div>
    </div>
  )
}
