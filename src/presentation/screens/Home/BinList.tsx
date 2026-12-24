import { Check } from 'lucide-react'
import type { Stick } from '../../../domain/entities/stick'
import { dipClass } from '../shared/dipClass'
import { StickActionsMenu } from './StickActionsMenu'

interface BinListProps {
  activeSticks: Stick[]
  selectedStickId: string | null
  onSelect: (id: string) => void
  onMarkDone: (id: string) => void
}

export function BinList({ activeSticks, selectedStickId, onSelect, onMarkDone }: BinListProps) {
  return (
    <ul className="bin-list" aria-labelledby="week-heading">
      {activeSticks.map((stick) => {
        const selected = stick.id === selectedStickId
        return (
          <li
            key={stick.id}
            data-stick-id={stick.id}
            className={`stick ${dipClass(stick.id)}${selected ? ' selected' : ''}`}
            // A shuffle can pick a stick that's scrolled out of view.
            ref={selected ? (el) => el?.scrollIntoView?.({ block: 'nearest' }) : undefined}
          >
            <button
              type="button"
              className="stick-name"
              onClick={() => onSelect(stick.id)}
              aria-pressed={selected}
              aria-label={`${stick.name}, in this week's plan${selected ? ', selected' : ''}`}
            >
              <span className="stick-name-text">{stick.name}</span>
              {selected && <span className="pick-tag">Tonight's pick</span>}
            </button>
            {selected && (
              <button
                type="button"
                className="done-button row-fixed"
                onClick={() => onMarkDone(stick.id)}
                aria-label={`Mark ${stick.name} as done and remove from this week's plan`}
              >
                <Check aria-hidden="true" size="1.1em" />
                Done
              </button>
            )}
            <StickActionsMenu stickId={stick.id} stickName={stick.name} />
          </li>
        )
      })}
    </ul>
  )
}
