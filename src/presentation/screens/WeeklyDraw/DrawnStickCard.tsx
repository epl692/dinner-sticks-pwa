import type { Stick } from '../../../domain/entities/stick'
import { dipClass } from '../shared/dipClass'

interface DrawnStickCardProps {
  stick: Stick
  onDiscard: () => void
}

export function DrawnStickCard({ stick, onDiscard }: DrawnStickCardProps) {
  return (
    <li data-stick-id={stick.id} className={`stick ${dipClass(stick.id)}`}>
      <span className="stick-name">
        <span className="stick-name-text">{stick.name}</span>
      </span>
      <button
        type="button"
        className="row-fixed"
        onClick={onDiscard}
        aria-label={`Discard ${stick.name} and draw a replacement`}
      >
        Discard
      </button>
    </li>
  )
}
