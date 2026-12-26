import type { StructureSize } from '../../Structure'
export const STRUCTURE_HEIGHTS = {
  default: { sm: 24, md: 40, lg: 64 },
  base48: { sm: 28, md: 48, lg: 76 },
} as const satisfies Record<string, Record<StructureSize, number>>
