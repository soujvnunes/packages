import { useId, useState } from 'react'
import { Icon, type IconNode } from '../../Icon'
import { Palette } from '../../Palette'
import { Structure } from '../../Structure'
import { FoundationsPanel } from './FoundationsPanel'
const THUMB: IconNode = [['circle', { cx: '12', cy: '12', r: '10', key: 'thumb' }]]
export const StatefulSwitch = () => {
  const id = useId()
  const [on, setOn] = useState(false)
  const thumb = <Icon iconNode={THUMB} fill="currentColor" />
  return (
    <FoundationsPanel label="A switch">
      <div className="flex items-center gap-12">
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
            leftSlot={!on && thumb}
            rightSlot={on && thumb}
            className="w-64 shrink-0"
            onClick={() => setOn(!on)}
          />
        </Palette>
        <label htmlFor={id}>E-mail me when I am outbid</label>
      </div>
    </FoundationsPanel>
  )
}
