import { useMemo, useState } from 'react'

const WEEK_DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']

function toDateKey(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function startOfDay(date) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

export default function CalendarPanel({ calendarEvents = [] }) {
  const today = startOfDay(new Date())
  const [currentMonth, setCurrentMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [selectedDate, setSelectedDate] = useState(today)

  const eventMap = useMemo(() => {
    return calendarEvents.reduce((acc, ev) => {
      acc[ev.date] = acc[ev.date] ? [...acc[ev.date], ev] : [ev]
      return acc
    }, {})
  }, [calendarEvents])

  const monthLabel = currentMonth.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()

    const firstDay = new Date(year, month, 1)
    const firstWeekday = (firstDay.getDay() + 6) % 7
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    const cells = []
    for (let i = 0; i < firstWeekday; i += 1) cells.push(null)
    for (let day = 1; day <= daysInMonth; day += 1) cells.push(new Date(year, month, day))

    return cells
  }, [currentMonth])

  const selectedKey = toDateKey(selectedDate)
  const selectedEvents = eventMap[selectedKey] || []

  function shiftMonth(offset) {
    setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + offset, 1))
  }

  function jumpToToday() {
    const now = startOfDay(new Date())
    setCurrentMonth(new Date(now.getFullYear(), now.getMonth(), 1))
    setSelectedDate(now)
  }

  return (
    <div className="p-4 rounded-2xl border border-[#003080] bg-gradient-to-br from-[#0e1020] to-[#1a2344]">
      {/* Header */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between mb-4">
        <div>
          <h3 className="dxc-heading text-2xl text-white tracking-wide">Programme Tracker</h3>
          <p className="text-sm text-[#9aa8cb]">
            The shared operational grid showing planned communications and MOR outputs in one joined-up timeline.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={jumpToToday}
            className="px-4 py-2 rounded-2xl bg-[#004aac] hover:bg-[#0056cc] text-white text-sm font-medium border border-[#2060cc] transition-colors"
          >
            Jump to today
          </button>
          <div className="px-4 py-2 rounded-2xl bg-[#151c2e] text-[#9aa8cb] text-sm border border-[#314164]">
            Selected: {selectedDate.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(620px,1fr)_420px]">
        {/* Calendar grid */}
        <section className="rounded-3xl border border-[#314164] bg-[#151c2e] p-4">
          <div className="flex items-center gap-2 mb-4">
            <button
              onClick={() => shiftMonth(-1)}
              className="px-4 py-2 rounded-2xl border border-[#314164] bg-[#1f2942] hover:bg-[#2a3655] text-[#edf2ff] text-sm font-semibold transition-colors"
            >
              ← Prev
            </button>
            <div className="px-8 py-2 rounded-2xl border border-[#004aac] bg-[#0e1020] text-white dxc-heading text-lg">
              {monthLabel}
            </div>
            <button
              onClick={() => shiftMonth(1)}
              className="px-4 py-2 rounded-2xl border border-[#314164] bg-[#1f2942] hover:bg-[#2a3655] text-[#edf2ff] text-sm font-semibold transition-colors"
            >
              Next →
            </button>
            <div className="ml-auto flex gap-2">
              <span className="px-3 py-1 rounded-full bg-[#ffae41] text-[#0e1020] text-xs font-semibold">All</span>
              <span className="px-3 py-1 rounded-full bg-[#004aac] text-white text-xs font-semibold">Composer</span>
              <span className="px-3 py-1 rounded-full bg-[#1f2942] text-[#9aa8cb] text-xs font-semibold border border-[#314164]">MOR</span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-3">
            {WEEK_DAYS.map((day) => (
              <div key={day} className="rounded-2xl border border-[#314164] text-center py-2 text-[#9aa8cb] text-sm font-semibold">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((day, idx) => {
              if (!day) return <div key={`empty-${idx}`} className="h-24" />

              const key = toDateKey(day)
              const events = eventMap[key] || []
              const isSelected = key === selectedKey
              const isToday = key === toDateKey(today)

              return (
                <button
                  key={key}
                  onClick={() => setSelectedDate(startOfDay(day))}
                  className={`h-24 rounded-3xl border p-2 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#ffae41] border-[#cc8a00] text-[#0e1020]'
                      : 'bg-[#1f2942] border-[#314164] text-[#edf2ff] hover:bg-[#263354] hover:border-[#4995ff]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-lg leading-none">{day.getDate()}</span>
                    {isToday && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${isSelected ? 'bg-[#0e1020] text-[#ffae41]' : 'bg-[#4995ff] text-white'}`}>
                        Today
                      </span>
                    )}
                  </div>
                  {events.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {events.slice(0, 2).map((ev, i) => (
                        <div key={`${key}-${i}`} className={`rounded-xl px-2 py-1 text-[11px] truncate ${isSelected ? 'bg-[#0e1020]/30 text-[#0e1020]' : 'bg-[#004aac]/50 text-[#b8d0ff]'}`}>
                          {ev.label}
                        </div>
                      ))}
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </section>

        {/* Selected day panel */}
        <aside className="rounded-3xl border border-[#314164] bg-[#151c2e] p-4 h-fit">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <h4 className="dxc-heading text-3xl text-white">Selected day</h4>
              <p className="text-[#9aa8cb] mt-1">
                {selectedDate.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#1f2942] text-[#9aa8cb] text-sm border border-[#314164]">
              {selectedEvents.length} item{selectedEvents.length === 1 ? '' : 's'}
            </span>
          </div>

          {selectedEvents.length === 0 ? (
            <div className="rounded-2xl border border-[#314164] px-4 py-3 text-[#9aa8cb] bg-[#1f2942]">
              No Composer or MOR items planned for this date yet.
            </div>
          ) : (
            <ul className="space-y-2">
              {selectedEvents.map((ev, i) => (
                <li key={`${selectedKey}-${i}`} className="rounded-2xl border border-[#314164] px-4 py-3 bg-[#1f2942]">
                  <p className="text-white font-semibold">{ev.label}</p>
                  <p className="text-[#9aa8cb] text-sm">{ev.programme}</p>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>
    </div>
  )
}
