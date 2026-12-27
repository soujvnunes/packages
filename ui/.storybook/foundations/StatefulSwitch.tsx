import { useId, useState } from 'react'
import { Palette } from '../../Palette'
import { Structure } from '../../Structure'
import { Circle } from './Circle'
import { Example } from './Example'
export const StatefulSwitch = () => {
  const id = useId()
  const [on, setOn] = useState(false)
  return (
    <Example label="A switch" className="flex items-center gap-12">
      <Palette
        asChild
        responsive
        color="main"
        stateful={{ aria: { checked: { true: 'filled', false: 'outlined' } } }}>
        <Structure
          id={id}
          shape="wide"
          size="md"
          role="switch"
          aria-checked={on}
          leftSlot={!on && <Circle />}
          rightSlot={on && <Circle />}
          className="w-64 shrink-0"
          onClick={() => setOn(!on)}
        />
      </Palette>
      <label htmlFor={id}>E-mail me when I am outbid</label>
    </Example>
  )
}
