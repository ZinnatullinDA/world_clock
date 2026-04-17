import type { WorldClockType } from './types/world-clock.types'
import WorldClockForm from './components/WorldClockForm'
import WorldClockList from './components/WorldClockList'

export default function App() {
  const [clocks, setClocks] = useState<WorldClockType[]>([])

  const handleAddClock = (name: string, timezone: number) => {
    const newClock: WorldClockType = {
      id: crypto.randomUUID(),
      name,
      timezone,
    }

    setClocks(prevClocks => [...prevClocks, newClock])
  }

  const handleRemoveClock = (id: string) => {
    setClocks(prevClocks => prevClocks.filter(clock => clock.id !== id))
  }

  return (
    <div className="app">
      <WorldClockForm onAddClock={handleAddClock} />
      <WorldClockList
        clocks={clocks}
        onRemoveClock={handleRemoveClock}
      />
    </div>
  )
}
