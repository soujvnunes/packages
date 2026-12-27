import { isValidElement } from 'react'
export const classNameOf = (child: React.ReactNode) =>
  isValidElement<{ className?: string }>(child) ? child.props.className : undefined
