import { createContext, useContext, useState } from 'react'
import { interviews as collegeInitial } from '../data/collegeMockData.js'

// ── Shared interview store ─────────────────────────────────────
// College schedules interviews here → Expert dashboard reads them.

const InterviewContext = createContext(null)

export function InterviewProvider({ children }) {
  const [interviews, setInterviews] = useState(collegeInitial)

  // Add a brand-new interview (college schedules)
  const scheduleInterview = (data) => {
    const next = {
      id: Date.now(),
      ...data,
      status: 'scheduled',
    }
    setInterviews(prev => [next, ...prev])
    return next
  }

  // Reschedule — update date / time / location only
  const rescheduleInterview = (id, patch) => {
    setInterviews(prev =>
      prev.map(iv => iv.id === id ? { ...iv, ...patch, status: 'scheduled' } : iv)
    )
  }

  // Cancel
  const cancelInterview = (id) => {
    setInterviews(prev =>
      prev.map(iv => iv.id === id ? { ...iv, status: 'cancelled' } : iv)
    )
  }

  // Mark completed
  const completeInterview = (id) => {
    setInterviews(prev =>
      prev.map(iv => iv.id === id ? { ...iv, status: 'completed' } : iv)
    )
  }

  // Mark as evaluated (after professor submits evaluation form)
  const markInterviewEvaluated = (id) => {
    setInterviews(prev =>
      prev.map(iv => iv.id === id ? { ...iv, evaluated: true } : iv)
    )
  }

  return (
    <InterviewContext.Provider value={{
      interviews,
      scheduleInterview,
      rescheduleInterview,
      cancelInterview,
      completeInterview,
      markInterviewEvaluated,
    }}>
      {children}
    </InterviewContext.Provider>
  )
}

export const useInterviews = () => {
  const ctx = useContext(InterviewContext)
  if (!ctx) throw new Error('useInterviews must be used within InterviewProvider')
  return ctx
}
