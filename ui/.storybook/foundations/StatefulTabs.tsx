import { useId, useState } from 'react'
import { Palette } from '../../Palette'
import { Structure } from '../../Structure'
import { Typography } from '../../Typography'
import { FoundationsPanel } from './FoundationsPanel'
const TABS = {
  bids: { label: 'Bids', panel: 'Twelve bids, the last one two minutes ago.' },
  car: { label: 'Car', panel: 'A 1973 Fusca with its first engine.' },
  docs: { label: 'Docs', panel: 'Its papers are in order, under one owner since 1973.' },
}
type Tab = keyof typeof TABS
const TAB_IDS = Object.keys(TABS) as readonly Tab[]
const STEPS = new Map([
  ['ArrowLeft', -1],
  ['ArrowRight', 1],
])
export const StatefulTabs = () => {
  const id = useId()
  const [selected, setSelected] = useState<Tab>('bids')
  const move = (event: React.KeyboardEvent) => {
    const step = STEPS.get(event.key)
    const next = step && TAB_IDS.at((TAB_IDS.indexOf(selected) + step) % TAB_IDS.length)
    if (!next) return
    setSelected(next)
    document.getElementById(`${id}-${next}`)?.focus()
  }
  return (
    <FoundationsPanel gap={12} label="Three tabs">
      <div role="tablist" aria-label="Lot 12" className="flex">
        {TAB_IDS.map((tab) => (
          <Palette
            key={tab}
            asChild
            responsive
            color="main"
            stateful={{ aria: { selected: { true: 'filled', false: 'flattened' } } }}>
            <Structure
              id={`${id}-${tab}`}
              shape="wide"
              size="md"
              role="tab"
              aria-selected={tab === selected}
              aria-controls={`${id}-panel`}
              tabIndex={tab === selected ? 0 : -1}
              onClick={() => setSelected(tab)}
              onKeyDown={move}>
              <Typography asChild variant="label">
                <span>{TABS[tab].label}</span>
              </Typography>
            </Structure>
          </Palette>
        ))}
      </div>
      <p role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${selected}`}>
        {TABS[selected].panel}
      </p>
    </FoundationsPanel>
  )
}
