import { useLayoutEffect, useRef, useState } from 'react'
import { Palette } from '../../Palette'
import { Typography } from '../../Typography'
type TypeSpecimenProps = Pick<React.ComponentProps<typeof Typography>, 'variant' | 'style' | 'children'>
const pixelsOf = (value: string) => Math.round(Number.parseFloat(value))
export const TypeSpecimen = ({ children, variant, style }: TypeSpecimenProps) => {
  const sample = useRef<HTMLParagraphElement>(null)
  const [metrics, setMetrics] = useState('')
  useLayoutEffect(() => {
    const element = sample.current
    if (!element) return
    const measure = () => {
      const { fontSize, lineHeight } = getComputedStyle(element)
      setMetrics(`${pixelsOf(fontSize)} over ${pixelsOf(lineHeight)}`)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(document.documentElement)
    return () => observer.disconnect()
  }, [])
  return (
    <div className="flex flex-col gap-4">
      <Typography ref={sample} variant={variant} style={style}>
        {children}
      </Typography>
      <Palette asChild color="main" variant="flattened" className="text-footnote">
        <span>{metrics}</span>
      </Palette>
    </div>
  )
}
