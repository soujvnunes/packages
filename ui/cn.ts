import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'
import { TYPOGRAPHY_VARIANTS, type TypographyVariant } from './typographyVariants.js'
const TYPE_VARIANTS = Object.keys(TYPOGRAPHY_VARIANTS) as TypographyVariant[]
const RADII = Array.from({ length: 12 }, (_, index) => String((index + 1) * 4))
const merge = extendTailwindMerge({ extend: { theme: { text: TYPE_VARIANTS, radius: RADII } } })
export const cn = (...inputs: ClassValue[]) => merge(clsx(inputs))
