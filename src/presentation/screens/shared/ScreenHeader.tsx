import { ArrowLeft } from 'lucide-react'

export function ScreenHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <header className="screen-header">
      <button type="button" className="quiet" onClick={onBack}>
        <ArrowLeft aria-hidden="true" size="1.2em" />
        Back
      </button>
      <h1>{title}</h1>
    </header>
  )
}
