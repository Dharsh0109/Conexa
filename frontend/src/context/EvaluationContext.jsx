import { createContext, useContext, useState } from 'react'
import {
  evaluations  as initialEvals,
  verifiedExperts as initialVerified,
  expertDirectory,
} from '../data/collegeMockData.js'

// ── Evaluation & Verification store ───────────────────────────
// College professors submit evaluations here after in-person interviews.
// Final verification always requires Super Admin approval — never auto-granted.

const EvaluationContext = createContext(null)

export function EvaluationProvider({ children }) {
  const [evaluations,     setEvaluations]     = useState(initialEvals)
  const [verifiedExperts, setVerifiedExperts] = useState(initialVerified)

  /**
   * Submit a new evaluation.
   * @param {object} payload  — all form fields
   * @param {function} markInterviewEvaluated — callback from InterviewContext
   */
  const submitEvaluation = (payload, markInterviewEvaluated) => {
    const avg = +(
      Object.values(payload.scores).reduce((s, v) => s + v, 0) /
      Object.values(payload.scores).length
    ).toFixed(2)

    const evaluation = {
      id:              Date.now(),
      ...payload,
      averageScore:    avg,
      evaluationDate:  new Date().toISOString().split('T')[0],
      status:          'completed',
    }

    setEvaluations(prev => [evaluation, ...prev])

    // Mark the interview as evaluated (status → 'evaluated')
    if (markInterviewEvaluated) markInterviewEvaluated(payload.interviewId)

    // Add / update the expert's verification record as 'pending_admin'
    // regardless of recommendation — Super Admin must approve final verification
    const expert = expertDirectory.find(e => e.id === payload.expertId)
    setVerifiedExperts(prev => {
      const exists = prev.find(v => v.expertId === payload.expertId)
      if (exists) {
        return prev.map(v =>
          v.expertId === payload.expertId
            ? { ...v, verificationStatus: 'pending_admin', lastEvaluationId: evaluation.id, lastEvaluationScore: avg, recommendation: payload.recommendation }
            : v
        )
      }
      return [
        {
          id:                  Date.now() + 1,
          expertId:            payload.expertId,
          expertName:          payload.expertName,
          expertAvatar:        payload.expertAvatar,
          expertAvatarColor:   payload.expertAvatarColor,
          headline:            expert?.headline ?? '',
          domain:              expert?.domain ?? '',
          skills:              expert?.skills?.slice(0, 4) ?? [],
          engagementType:      payload.evaluationCategory,
          department:          payload.department,
          verificationStatus:  'pending_admin',
          lastEvaluationId:    evaluation.id,
          lastEvaluationScore: avg,
          recommendation:      payload.recommendation,
          engagementStatus:    'pending_admin',
          sessionsCompleted:   0,
          nextSession:         null,
        },
        ...prev,
      ]
    })

    return evaluation
  }

  return (
    <EvaluationContext.Provider value={{
      evaluations,
      verifiedExperts,
      submitEvaluation,
    }}>
      {children}
    </EvaluationContext.Provider>
  )
}

export const useEvaluations = () => {
  const ctx = useContext(EvaluationContext)
  if (!ctx) throw new Error('useEvaluations must be used within EvaluationProvider')
  return ctx
}
