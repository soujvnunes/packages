import { createContext } from 'react'
type CardIds = { titleId?: string; descriptionId?: string }
export const CardContext = createContext<CardIds>({})
