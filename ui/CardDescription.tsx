'use client'
import { use } from 'react'
import { CardContext } from './CardContext.js'
import { hasRenderChild } from './hasRenderChild.js'
type CardDescriptionRenderProps = Omit<React.HTMLAttributes<HTMLElement>, 'children'> & {
  'data-slot': 'card-description'
}
type CardDescriptionProps =
  | React.ComponentProps<'p'>
  | (Omit<React.HTMLAttributes<HTMLElement>, 'children'> & {
      children: (props: CardDescriptionRenderProps) => React.ReactNode
    })
export const CardDescription = (props: CardDescriptionProps) => {
  const { descriptionId } = use(CardContext)
  const wired = {
    ...(descriptionId !== undefined && { id: descriptionId }),
    'data-slot': 'card-description',
  } as const
  if (hasRenderChild(props)) {
    const { children, ...rest } = props
    return children({ ...rest, ...wired })
  }
  return <p {...props} {...wired} />
}
