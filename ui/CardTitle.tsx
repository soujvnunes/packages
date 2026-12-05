'use client'
import { use } from 'react'
import { CardContext } from './CardContext.js'
import { hasRenderChild } from './hasRenderChild.js'
type CardTitleRenderProps = Omit<React.HTMLAttributes<HTMLElement>, 'children'> & {
  'data-slot': 'card-title'
}
type CardTitleProps =
  | React.ComponentProps<'h2'>
  | (Omit<React.HTMLAttributes<HTMLElement>, 'children'> & {
      children: (props: CardTitleRenderProps) => React.ReactNode
    })
export const CardTitle = (props: CardTitleProps) => {
  const { titleId } = use(CardContext)
  const wired = { ...(titleId !== undefined && { id: titleId }), 'data-slot': 'card-title' } as const
  if (hasRenderChild(props)) {
    const { children, ...rest } = props
    return children({ ...rest, ...wired })
  }
  return <h2 {...props} {...wired} />
}
