import type { FormEvent } from 'react'

interface WorldClockFormProps {
  onAddClock: (name: string, timezone: number) => void
}

export default function WorldClockForm({ onAddClock }: WorldClockFormProps) {
  const [name, setName] = useState('')
  const [timezone, setTimezone] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedName = name.trim()
    const parsedTimezone = Number(timezone)

    if (!trimmedName || Number.isNaN(parsedTimezone)) {
      return
    }

    onAddClock(trimmedName, parsedTimezone)

    setName('')
    setTimezone('')
  }

  return (
    <form
      className="clock-form"
      onSubmit={handleSubmit}
    >
      <div className="form-group">
        <label htmlFor="name">
          Название
        </label>
        <input
          id="name"
          onChange={e => setName(e.target.value)}
          type="text"
          value={name}
        />
      </div>

      <div className="form-group">
        <label htmlFor="timezone">
          Временная зона
        </label>
        <input
          id="timezone"
          onChange={e => setTimezone(e.target.value)}
          step="0.5"
          type="number"
          value={timezone}
        />
      </div>

      <button type="submit">
        Добавить
      </button>
    </form>
  )
}
