import { useState, type KeyboardEvent } from 'react'

export interface Practice {
  username: string
  easy: number
  medium: number
  hard: number
  longestStreak: number
  days: { date: string; count: number }[]
}

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})
const formatDay = (date: string) => dateFormat.format(new Date(date))
const describe = ({ date, count }: Practice['days'][number]) =>
  formatDay(date) +
  ' · ' +
  count +
  (count === 1 ? ' submission' : ' submissions')

export function LeetCodeCalendar({ practice }: { practice: Practice }) {
  const { easy, medium, hard, longestStreak, days } = practice
  const total = days.reduce((sum, day) => sum + day.count, 0)
  const active = days.filter((day) => day.count > 0).length
  const offset = new Date(days[0].date).getUTCDay()
  const weeks = Math.ceil((offset + days.length) / 7)
  const [selected, setSelected] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const current = hovered ?? selected
  const last = days.length - 1

  function navigate(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next: Record<string, number> = {
      ArrowLeft: index - 7,
      ArrowRight: index + 7,
      ArrowUp: index - 1,
      ArrowDown: index + 1,
      Home: 0,
      End: last,
    }
    if (!(e.key in next)) return
    e.preventDefault()
    setHovered(null)
    const destination = Math.max(0, Math.min(last, next[e.key]))
    const buttons = e.currentTarget.parentElement?.querySelectorAll('button')
    buttons?.[destination].focus({ preventScroll: true })
  }

  return (
    <>
      <dl className="practice-stats">
        {[
          ['Problems solved', easy + medium + hard],
          ['Easy', easy],
          ['Medium', medium],
          ['Hard', hard],
          ['Longest streak', longestStreak + ' days'],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="micro">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="calendar-heading micro">
        <span>
          {total} submissions · {active} active days
        </span>
        <span className="legend flex items-center gap-1">
          Less{' '}
          {[0, 1, 2, 3, 4].map((n) => (
            <i key={n} data-level={n} />
          ))}{' '}
          More
        </span>
      </div>
      <div
        className="heatmap"
        role="group"
        aria-label="LeetCode daily submissions. Use arrow keys to explore dates."
        style={{ gridTemplateColumns: 'repeat(' + weeks + ',minmax(0,1fr))' }}
        onMouseLeave={() => setHovered(null)}
      >
        {Array.from({ length: offset }, (_, i) => (
          <span key={i} aria-hidden="true" />
        ))}
        {days.map((day, i) => (
          <button
            key={day.date}
            type="button"
            aria-label={describe(day)}
            tabIndex={i === (selected ?? last) ? 0 : -1}
            data-level={Math.min(day.count, 4)}
            data-active={current === i || undefined}
            onFocus={() => setSelected(i)}
            onClick={() => setSelected(i)}
            onMouseEnter={() => setHovered(i)}
            onKeyDown={(e) => navigate(e, i)}
          />
        ))}
      </div>
      <div className="calendar-caption micro">
        <span>
          {formatDay(days[0].date)} – {formatDay(days[last].date)}
        </span>
        <span>
          {current === null
            ? 'Select a day for details'
            : describe(days[current])}
        </span>
      </div>
    </>
  )
}
