'use client'
import { use } from 'react'
import { CardContext } from './CardContext.js'
import { hasRenderChild } from './hasRenderChild.js'
const HEADING_TAGS = { 2: 'h2', 3: 'h3', 4: 'h4', 5: 'h5', 6: 'h6' } as const
type CardTitleRenderProps = Omit<React.HTMLAttributes<HTMLElement>, 'children'> & {
  'data-slot': 'card-title'
}
type CardTitleProps =
  | (React.ComponentProps<'h2'> & { level?: keyof typeof HEADING_TAGS })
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
  const { level = 2, ...rest } = props
  const Heading = HEADING_TAGS[level]
  return <Heading {...rest} {...wired} />
}
