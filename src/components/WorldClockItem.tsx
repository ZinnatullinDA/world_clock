import type { WorldClockType } from '../types/world-clock.types'

interface WorldClockItemProps {
  clock: WorldClockType
  onRemoveClock: (id: string) => void
}

function getCityTime(timezoneOffset: number): string {
  const now = new Date()
  const utc = now.getTime() + now.getTimezoneOffset() * 60000
  const cityTime = new Date(utc + timezoneOffset * 3600000)

  return cityTime.toLocaleTimeString('ru-RU', {
    hour12: false,
  })
}

export default function WorldClockItem({ clock, onRemoveClock }: WorldClockItemProps) {
  const [time, setTime] = useState(getCityTime(clock.timezone))

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTime(getCityTime(clock.timezone))
    }, 1000)

    return () => {
      clearInterval(intervalId)
    }
  }, [clock.timezone])

  return (
    <div className="clock-item">
      <div className="clock-header">
        <span className="clock-name">
          {clock.name}
        </span>
        <button
          className="remove-button"
          onClick={() => onRemoveClock(clock.id)}
          type="button"
        >
          ×
        </button>
      </div>

      <div className="clock-time">
        {time}
      </div>
    </div>
  )
}
