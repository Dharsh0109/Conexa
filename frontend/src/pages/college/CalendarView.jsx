import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

const statusDot = {
  scheduled:   'bg-sage-500',
  completed:   'bg-moss-500',
  cancelled:   'bg-sand-400',
  rescheduled: 'bg-terracotta-400',
}

export default function CalendarView({ interviews, onSelectInterview }) {
  const today = new Date()
  const [year,  setYear]  = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())

  const prev = () => { if (month === 0) { setMonth(11); setYear(y => y - 1) } else setMonth(m => m - 1) }
  const next = () => { if (month === 11) { setMonth(0); setYear(y => y + 1) } else setMonth(m => m + 1) }

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  // Map date string → interviews
  const byDate = {}
  interviews.forEach(iv => {
    if (!iv.date) return
    const d = iv.date // 'YYYY-MM-DD'
    if (!byDate[d]) byDate[d] = []
    byDate[d].push(iv)
  })

  const cells = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  return (
    <div className="card p-5">
      {/* Month nav */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={prev} className="p-1.5 rounded-lg hover:bg-sand-100 transition-colors">
          <ChevronLeft size={16} className="text-moss-500" />
        </button>
        <p className="text-sm font-semibold text-moss-700">{MONTHS[month]} {year}</p>
        <button onClick={next} className="p-1.5 rounded-lg hover:bg-sand-100 transition-colors">
          <ChevronRight size={16} className="text-moss-500" />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {DOW.map(d => (
          <div key={d} className="text-center text-[10px] font-semibold text-moss-400 py-1">{d}</div>
        ))}
      </div>

      {/* Cells */}
      <div className="grid grid-cols-7 gap-px bg-sand-200 rounded-lg overflow-hidden border border-sand-200">
        {cells.map((day, i) => {
          if (!day) return <div key={`e-${i}`} className="bg-cream-100 min-h-[64px]" />
          const dateStr = `${year}-${String(month + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`
          const dayIvs = byDate[dateStr] ?? []
          const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === day
          return (
            <div key={day} className="bg-white min-h-[64px] p-1.5 flex flex-col gap-1">
              <span className={`text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full flex-shrink-0
                ${isToday ? 'bg-sage-500 text-white' : 'text-moss-600'}`}>
                {day}
              </span>
              {dayIvs.slice(0, 2).map(iv => (
                <button
                  key={iv.id}
                  onClick={() => onSelectInterview(iv)}
                  className="w-full text-left truncate"
                >
                  <span className={`flex items-center gap-1 text-[9px] font-medium px-1.5 py-0.5 rounded
                    ${statusDot[iv.status] === 'bg-sage-500' ? 'bg-sage-100 text-sage-700' :
                      statusDot[iv.status] === 'bg-moss-500' ? 'bg-moss-100 text-moss-700' :
                      statusDot[iv.status] === 'bg-terracotta-400' ? 'bg-terracotta-100 text-terracotta-600' :
                      'bg-sand-100 text-moss-400'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${statusDot[iv.status]}`} />
                    <span className="truncate">{iv.expertName.split(' ').slice(-1)[0]}</span>
                  </span>
                </button>
              ))}
              {dayIvs.length > 2 && (
                <span className="text-[9px] text-moss-400 px-1">+{dayIvs.length - 2} more</span>
              )}
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-4">
        {[['scheduled','Scheduled','bg-sage-500'],['completed','Completed','bg-moss-500'],['rescheduled','Rescheduled','bg-terracotta-400'],['cancelled','Cancelled','bg-sand-400']].map(([,label,dot]) => (
          <span key={label} className="flex items-center gap-1.5 text-[10px] text-moss-500">
            <span className={`w-2 h-2 rounded-full ${dot}`} />{label}
          </span>
        ))}
      </div>
    </div>
  )
}
