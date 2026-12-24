import { useState } from 'react'
import { Jar } from '../shared/Jar'

interface RandomPickButtonProps {
  stickIds: string[]
  onPick: () => void
}

/** The jar is the button: tap it to shake out tonight's meal. */
export function RandomPickButton({ stickIds, onPick }: RandomPickButtonProps) {
  // Remounting the jar restarts its shake. The pick itself never waits for it.
  const [shakes, setShakes] = useState(0)

  return (
    <button
      type="button"
      className="jar-button"
      onClick={() => {
        setShakes((n) => n + 1)
        onPick()
      }}
      aria-label="Pick a random meal from this week's plan"
    >
      <Jar key={shakes} stickIds={stickIds} className={shakes ? 'jar-shaking' : undefined} />
      <span className="jar-caption">Pick a random meal</span>
    </button>
  )
}
