import { createContext, useContext, useState } from 'react'
import { interviews as collegeInitial } from '../data/collegeMockData.js'

const InterviewContext = createContext(null)

export function InterviewProvider({ children, pushNotification }) {
  const [interviews, setInterviews] = useState(collegeInitial)

  const push = pushNotification ?? (() => {})

  const scheduleInterview = (data) => {
    const next = { id: Date.now(), ...data, status: 'scheduled' }
    setInterviews(prev => [next, ...prev])

    // Notify the expert that an interview has been scheduled
    push('expert', {
      notifType: 'interview_scheduled',
      title:     'Interview Scheduled',
      body:      `${data.college ?? 'A college'} has scheduled an interview with you on ${data.date} at ${data.time} for ${data.evaluationCategory}.`,
    })
    // Notify the college as confirmation
    push('college', {
      notifType: 'interview_scheduled',
      title:     'Interview Scheduled',
      body:      `Interview with ${data.expertName} has been scheduled for ${data.date} at ${data.time}.`,
    })
    return next
  }

  const rescheduleInterview = (id, patch) => {
    setInterviews(prev =>
      prev.map(iv => iv.id === id ? { ...iv, ...patch, status: 'scheduled' } : iv)
    )
    const iv = interviews.find(i => i.id === id)
    if (iv) {
      push('expert', {
        notifType: 'interview_rescheduled',
        title:     'Interview Rescheduled',
        body:      `Your interview for ${iv.evaluationCategory} has been rescheduled to ${patch.date ?? iv.date} at ${patch.time ?? iv.time}.`,
      })
      push('college', {
        notifType: 'interview_rescheduled',
        title:     'Interview Rescheduled',
        body:      `Interview with ${iv.expertName} has been rescheduled to ${patch.date ?? iv.date} at ${patch.time ?? iv.time}.`,
      })
    }
  }

  const cancelInterview = (id) => {
    setInterviews(prev =>
      prev.map(iv => iv.id === id ? { ...iv, status: 'cancelled' } : iv)
    )
    const iv = interviews.find(i => i.id === id)
    if (iv) {
      push('expert', {
        notifType: 'interview_cancelled',
        title:     'Interview Cancelled',
        body:      `Your interview for ${iv.evaluationCategory} at ${iv.location} has been cancelled.`,
      })
      push('college', {
        notifType: 'interview_cancelled',
        title:     'Interview Cancelled',
        body:      `Interview with ${iv.expertName} on ${iv.date} has been cancelled.`,
      })
    }
  }

  const completeInterview = (id) => {
    setInterviews(prev =>
      prev.map(iv => iv.id === id ? { ...iv, status: 'completed' } : iv)
    )
  }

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
