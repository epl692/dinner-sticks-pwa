import { ChevronDown, Pencil, Plus, RotateCcw, Users } from 'lucide-react'
import { useState } from 'react'
import { useFamilyStore } from '../../../state/useFamilyStore'
import { filterActiveDisplayable } from '../../../domain/rules/staleReferences'
import { useBinStore } from '../../../state/useBinStore'
import { usePoolsStore } from '../../../state/usePoolsStore'
import { useSticksStore } from '../../../state/useSticksStore'
import { useNavigationStack } from '../../navigation/useNavigationStack'
import { AddStickToBinDialog } from '../shared/AddStickToBinDialog'
import { EmptyState } from '../shared/EmptyState'
import { Jar } from '../shared/Jar'
import { BinList } from './BinList'
import { LINK_TEXT } from '../Family/linkText'
import { RandomPickButton } from './RandomPickButton'

export function HomeScreen() {
  const pools = usePoolsStore((s) => s.pools)
  const activePoolId = usePoolsStore((s) => s.activePoolId)
  const sticks = useSticksStore((s) => s.sticks)
  const bin = useBinStore((s) => s.bin)
  const markDone = useBinStore((s) => s.markDone)
  const push = useNavigationStack((s) => s.push)
  const familyName = useFamilyStore((s) => s.familyName)
  const link = useFamilyStore((s) => s.link)

  const [selectedStickId, setSelectedStickId] = useState<string | null>(null)
  const [addDialogOpen, setAddDialogOpen] = useState(false)

  const activePool = pools.find((p) => p.id === activePoolId)
  const activeSticks = bin ? filterActiveDisplayable(bin, sticks) : []

  function handleRandomPick() {
    if (activeSticks.length === 0) return
    const pick = activeSticks[Math.floor(Math.random() * activeSticks.length)]
    setSelectedStickId(pick.id)
  }

  async function handleMarkDone(stickId: string) {
    await markDone(stickId)
    setSelectedStickId(null)
  }

  const selectedStick = activeSticks.find((s) => s.id === selectedStickId)

  return (
    <main data-screen="home">
      <header className="top-bar">
        <button
          type="button"
          className="tape-label"
          onClick={() => push('poolSwitcher')}
          aria-label={`Active pool: ${activePool?.name ?? ''}. Tap to switch.`}
        >
          {activePool?.name}
          <ChevronDown aria-hidden="true" size="1em" />
        </button>

        <button
          type="button"
          className="quiet family-chip"
          onClick={() => push('family')}
          aria-label={`Family: ${familyName ?? ''}. ${LINK_TEXT[link]}. Open family and sharing.`}
        >
          <Users aria-hidden="true" size="1.1em" />
          <span>
            {familyName ?? 'Family'}
            <span className="hint">
              {link === 'online' ? 'Synced' : link === 'connecting' ? 'Connecting' : 'Offline'}
            </span>
          </span>
        </button>
      </header>

      <h1 id="week-heading">This week's sticks</h1>
      {/* Says the pick and what's left, for screen readers and automated agents. */}
      <p className="visually-hidden" aria-live="polite">
        {selectedStick
          ? `Tonight's pick: ${selectedStick.name}.`
          : `${activeSticks.length} meals left in this week's plan.`}
      </p>

      {!activePool ? (
        <EmptyState
          message="Waiting for your family's meals to arrive. This needs a connection the first time."
          actionLabel="Add a pool"
          onAction={() => push('poolSwitcher')}
        />
      ) : activeSticks.length === 0 ? (
        <>
          <div className="jar-stage">
            <Jar stickIds={sticks.map((s) => s.id)} />
          </div>
          <EmptyState
            message="No meals planned this week"
            actionLabel="Start a weekly draw"
            onAction={() => push('weeklyDraw')}
          />
        </>
      ) : (
        <>
          <div className="jar-stage">
            <RandomPickButton stickIds={activeSticks.map((s) => s.id)} onPick={handleRandomPick} />
          </div>
          <BinList
            activeSticks={activeSticks}
            selectedStickId={selectedStickId}
            onSelect={setSelectedStickId}
            onMarkDone={handleMarkDone}
          />
        </>
      )}

      <nav className="action-grid" aria-label="Plan and meal ideas">
        {bin && (
          <button type="button" onClick={() => setAddDialogOpen(true)}>
            <Plus aria-hidden="true" size="1.2em" />
            Add a meal to this week's plan
          </button>
        )}

        {activeSticks.length > 0 && (
          <button type="button" onClick={() => push('weeklyDraw')}>
            <RotateCcw aria-hidden="true" size="1.1em" />
            Start a new weekly draw
          </button>
        )}

        <button type="button" onClick={() => push('poolManagement')}>
          <Pencil aria-hidden="true" size="1.1em" />
          Manage meal ideas
        </button>
      </nav>

      <AddStickToBinDialog open={addDialogOpen} onClose={() => setAddDialogOpen(false)} />
    </main>
  )
}
