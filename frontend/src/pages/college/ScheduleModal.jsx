import { useState, useEffect } from 'react'
import { X, Plus, Trash2, AlertCircle } from 'lucide-react'
import { expertDirectory, collegeProfile } from '../../data/collegeMockData.js'

const EVAL_CATEGORIES = [
  'Project Mentoring', 'Workshop Delivery', 'Guest Lecture',
  'Curriculum Design', 'Technical Assessment', 'Research Collaboration',
]

const DURATIONS = ['30 minutes', '45 minutes', '60 minutes', '90 minutes']

const LOCATIONS = [
  'Faculty Block, Room 204',
  'Admin Block, Conference Room 1',
  'Robotics Lab, Block C',
  'Seminar Hall, Main Building',
  'CSE Department, Lab 3',
  'Director\'s Conference Room',
]

function Field({ label, error, required, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-moss-500">
        {label}{required && <span className="text-terracotta-400 ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-[10px] text-terracotta-500 flex items-center gap-1">
          <AlertCircle size={10} />{error}
        </p>
      )}
    </div>
  )
}

const empty = {
  expertId: '',
  department: '',
  date: '',
  time: '',
  duration: '45 minutes',
  location: '',
  customLocation: '',
  panelInput: '',
  panel: [],
  evaluationCategory: '',
  notes: '',
}

export default function ScheduleModal({ mode, existing, onConfirm, onClose }) {
  const isReschedule = mode === 'reschedule'
  const [form, setForm] = useState(() => {
    if (isReschedule && existing) {
      return {
        ...empty,
        expertId:           String(existing.expertId),
        department:         existing.department,
        date:               existing.date,
        time:               existing.time,
        duration:           existing.duration,
        location:           LOCATIONS.includes(existing.location) ? existing.location : 'custom',
        customLocation:     LOCATIONS.includes(existing.location) ? '' : existing.location,
        panel:              existing.panel ?? [],
        panelInput:         '',
        evaluationCategory: existing.evaluationCategory,
        notes:              existing.notes ?? '',
      }
    }
    return { ...empty }
  })
  const [errors, setErrors] = useState({})

  const set = (k) => (v) => setForm(f => ({ ...f, [k]: v }))

  const addPanel = () => {
    const name = form.panelInput.trim()
    if (!name) return
    if (form.panel.includes(name)) return
    setForm(f => ({ ...f, panel: [...f.panel, name], panelInput: '' }))
  }

  const removePanel = (name) => setForm(f => ({ ...f, panel: f.panel.filter(p => p !== name) }))

  const validate = () => {
    const e = {}
    if (!form.expertId)           e.expertId = 'Select an expert'
    if (!form.department)         e.department = 'Select a department'
    if (!form.date)               e.date = 'Select a date'
    if (!form.time)               e.time = 'Enter a time'
    if (!form.evaluationCategory) e.evaluationCategory = 'Select a category'
    const loc = form.location === 'custom' ? form.customLocation.trim() : form.location
    if (!loc)                     e.location = 'Enter a location'
    if (form.panel.length === 0)  e.panel = 'Add at least one panel member'
    const today = new Date(); today.setHours(0,0,0,0)
    if (form.date && new Date(form.date) < today) e.date = 'Date cannot be in the past'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return
    const expert = expertDirectory.find(e => String(e.id) === String(form.expertId))
    const loc = form.location === 'custom' ? form.customLocation.trim() : form.location
    const payload = {
      expertId:           expert.id,
      expertName:         expert.name,
      expertAvatar:       expert.avatar,
      expertAvatarColor:  expert.avatarColor,
      expertHeadline:     expert.headline,
      domain:             expert.domain,
      department:         form.department,
      date:               form.date,
      time:               form.time,
      duration:           form.duration,
      location:           loc,
      panel:              form.panel,
      evaluationCategory: form.evaluationCategory,
      notes:              form.notes,
      mode:               'In-Person',
      college:            collegeProfile.shortName,
    }
    onConfirm(payload)
  }

  // today string for min date
  const todayStr = new Date().toISOString().split('T')[0]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-moss-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-modal w-full max-w-2xl max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-sand-200 flex-shrink-0">
          <div>
            <p className="text-sm font-semibold text-moss-700">
              {isReschedule ? 'Reschedule Interview' : 'Schedule Interview'}
            </p>
            <p className="text-xs text-moss-400 mt-0.5">
              {isReschedule ? 'Update the interview details below.' : 'Fill in all required fields to schedule an in-person interview.'}
            </p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-sand-100 transition-colors">
            <X size={16} className="text-moss-500" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">

          {/* Expert */}
          <Field label="Expert" required error={errors.expertId}>
            <select
              value={form.expertId}
              onChange={e => set('expertId')(e.target.value)}
              disabled={isReschedule}
              className="input-base text-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <option value="">Select an expert…</option>
              {expertDirectory.map(ex => (
                <option key={ex.id} value={ex.id}>{ex.name} — {ex.domain}</option>
              ))}
            </select>
          </Field>

          {/* Department */}
          <Field label="College Department" required error={errors.department}>
            <select value={form.department} onChange={e => set('department')(e.target.value)} className="input-base text-sm">
              <option value="">Select department…</option>
              {collegeProfile.departments.map(d => <option key={d}>{d}</option>)}
            </select>
          </Field>

          {/* Date + Time */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Interview Date" required error={errors.date}>
              <input type="date" min={todayStr} value={form.date}
                onChange={e => set('date')(e.target.value)} className="input-base text-sm" />
            </Field>
            <Field label="Interview Time" required error={errors.time}>
              <input type="time" value={form.time}
                onChange={e => set('time')(e.target.value)} className="input-base text-sm" />
            </Field>
          </div>

          {/* Duration */}
          <Field label="Duration">
            <select value={form.duration} onChange={e => set('duration')(e.target.value)} className="input-base text-sm">
              {DURATIONS.map(d => <option key={d}>{d}</option>)}
            </select>
          </Field>

          {/* Location */}
          <Field label="Campus Location" required error={errors.location}>
            <select value={form.location} onChange={e => set('location')(e.target.value)} className="input-base text-sm">
              <option value="">Select location…</option>
              {LOCATIONS.map(l => <option key={l}>{l}</option>)}
              <option value="custom">Other (enter manually)</option>
            </select>
            {form.location === 'custom' && (
              <input
                type="text"
                value={form.customLocation}
                onChange={e => set('customLocation')(e.target.value)}
                placeholder="Enter full campus location…"
                className="input-base text-sm mt-2"
              />
            )}
          </Field>

          {/* Evaluation Category */}
          <Field label="Technical Evaluation Category" required error={errors.evaluationCategory}>
            <select value={form.evaluationCategory} onChange={e => set('evaluationCategory')(e.target.value)} className="input-base text-sm">
              <option value="">Select category…</option>
              {EVAL_CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>

          {/* Interview Panel */}
          <Field label="Interview Panel" required error={errors.panel}>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.panelInput}
                onChange={e => set('panelInput')(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addPanel())}
                placeholder="Prof. Name, Dr. Name…"
                className="input-base text-sm flex-1"
              />
              <button type="button" onClick={addPanel}
                className="btn-outline text-xs px-3 flex items-center gap-1 flex-shrink-0">
                <Plus size={13} /> Add
              </button>
            </div>
            {form.panel.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {form.panel.map(p => (
                  <span key={p} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sage-50 border border-sage-200 text-xs text-sage-700">
                    {p}
                    <button onClick={() => removePanel(p)} className="text-sage-400 hover:text-terracotta-500">
                      <Trash2 size={10} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </Field>

          {/* Instructions / Notes */}
          <Field label="Instructions / Notes">
            <textarea
              rows={3}
              value={form.notes}
              onChange={e => set('notes')(e.target.value)}
              placeholder="Preparation notes, documents to bring, agenda…"
              className="input-base text-sm resize-none"
            />
          </Field>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-sand-200 flex-shrink-0">
          <button onClick={onClose} className="btn-outline text-sm">Cancel</button>
          <button onClick={handleSubmit} className="btn-primary text-sm">
            {isReschedule ? 'Save Changes' : 'Schedule Interview'}
          </button>
        </div>
      </div>
    </div>
  )
}
