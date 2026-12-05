import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'
const TYPE_VARIANTS = ['footnote', 'label', 'legend', 'body', 'title', 'heading', 'headline', 'display']
const RADII = Array.from({ length: 12 }, (_, index) => String((index + 1) * 4))
const merge = extendTailwindMerge({ extend: { theme: { text: TYPE_VARIANTS, radius: RADII } } })
export const cn = (...inputs: ClassValue[]) => merge(clsx(inputs))
