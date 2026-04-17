import type { WorldClockType } from '../types/world-clock.types'
import WorldClockItem from './WorldClockItem'

interface WorldClockListProps {
  clocks: WorldClockType[]
  onRemoveClock: (id: string) => void
}

export default function WorldClockList({
  clocks,
  onRemoveClock,
}: WorldClockListProps) {
  return (
    <div className="clock-list">
      {clocks.map(clock => (
        <WorldClockItem
          clock={clock}
          key={clock.id}
          onRemoveClock={onRemoveClock}
        />
      ))}
    </div>
  )
}
