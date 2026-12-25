'use client'
import { useEffect, useId, useMemo, useRef } from 'react'
import { cva } from 'class-variance-authority'
import { CardContext } from './CardContext.js'
import { cn } from './cn.js'
import { hasRenderChild } from './hasRenderChild.js'
type CardRenderProps = Omit<React.HTMLAttributes<HTMLElement>, 'children'> & {
  'aria-labelledby': string
  'aria-describedby': string
  'data-slot': 'card'
  className: string
}
type CardProps =
  | React.ComponentProps<'article'>
  | (Omit<React.HTMLAttributes<HTMLElement>, 'children'> & {
      children: (props: CardRenderProps) => React.ReactNode
    })
const cardVariants = cva(
  'card-parent flex flex-col items-start gap-12 rounded-24 bg-(--card-background-color) p-12 text-(--card-text-color) inset-ring inset-ring-(--card-border-color)',
)
export const Card = (props: CardProps) => {
  const id = useId()
  const ids = useMemo(() => ({ titleId: `${id}-title`, descriptionId: `${id}-description` }), [id])
  const checked = useRef(false)
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' || checked.current) return
    checked.current = true
    const partIds = { CardTitle: ids.titleId, CardDescription: ids.descriptionId }
    const missing = Object.entries(partIds)
      .filter(([, partId]) => document.getElementById(partId) === null)
      .map(([part]) => part)
    if (missing.length > 0) {
      console.error(
        `A Card needs a CardTitle and a CardDescription inside it, and this one has no ${missing.join(' and no ')}.`,
      )
    }
  }, [ids])
  const wired = {
    'aria-labelledby': ids.titleId,
    'aria-describedby': ids.descriptionId,
    'data-slot': 'card',
    className: cn(cardVariants(), props.className),
  } as const
  if (hasRenderChild(props)) {
    const { children, ...rest } = props
    return <CardContext value={ids}>{children({ ...rest, ...wired })}</CardContext>
  }
  return (
    <CardContext value={ids}>
      <article {...props} {...wired} />
    </CardContext>
  )
}
