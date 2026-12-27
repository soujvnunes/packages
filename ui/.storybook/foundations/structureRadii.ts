import type { StructureShape, StructureSize } from '../../Structure'
type Radii = Record<StructureSize, number>
const cornersOf = (wide: Radii, standard: Radii): Record<StructureShape, Radii> => ({
  square: wide,
  wide,
  standard,
})
export const STRUCTURE_RADII = {
  base8: cornersOf({ sm: 5, md: 8, lg: 13 }, { sm: 5, md: 8, lg: 11 }),
  base12: cornersOf({ sm: 7, md: 12, lg: 19 }, { sm: 8, md: 12, lg: 16 }),
  base16: cornersOf({ sm: 10, md: 16, lg: 26 }, { sm: 8, md: 12, lg: 16 }),
  default: cornersOf({ sm: 12, md: 20, lg: 32 }, { sm: 11, md: 16, lg: 21 }),
  base24: cornersOf({ sm: 14, md: 24, lg: 38 }, { sm: 13, md: 20, lg: 27 }),
  base28: cornersOf({ sm: 17, md: 28, lg: 45 }, { sm: 16, md: 24, lg: 32 }),
  height48: cornersOf({ sm: 10, md: 20, lg: 30 }, { sm: 11, md: 16, lg: 21 }),
  oneForEverySize: cornersOf({ sm: 20, md: 20, lg: 20 }, { sm: 16, md: 16, lg: 16 }),
}
