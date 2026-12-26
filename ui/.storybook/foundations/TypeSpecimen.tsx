import { useLayoutEffect, useRef, useState } from 'react'
import { Palette } from '../../Palette'
interface TypeSpecimenProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}
const pixelsOf = (value: string) => Math.round(Number.parseFloat(value))
export const TypeSpecimen = ({ children, className, style }: TypeSpecimenProps) => {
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
      <p ref={sample} className={className} style={style}>
        {children}
      </p>
      <Palette asChild color="main" variant="flattened" className="text-footnote">
        <span>{metrics}</span>
      </Palette>
    </div>
  )
}
