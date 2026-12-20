import { useState, useEffect, useCallback } from 'react'
import { collegeProfile } from '../../data/collegeMockData.js'
import { useToast } from '../../hooks/useToast.js'
import { ToastContainer } from '../../components/dashboard/ToastNotification.jsx'
import {
  SettingsSection, Field, TextInput, SelectInput, Toggle, AvatarBlock, UnsavedBanner,
} from '../../components/dashboard/SettingsComponents.jsx'

const LS_KEY = 'conexa_college_settings'

const DEFAULTS = {
  // Account
  name:         collegeProfile.contactPerson.name,
  email:        collegeProfile.contactPerson.email,
  phone:        collegeProfile.contactPerson.phone,
  designation:  collegeProfile.contactPerson.designation,
  // Notifications
  notifInterview:     true,
  notifVerification:  true,
  notifCollaboration: true,
  notifEmail:         false,
  // Appearance
  theme: 'system',
  // College-specific
  institutionName:    collegeProfile.name,
  institutionWebsite: collegeProfile.website,
  institutionCity:    collegeProfile.city,
  institutionState:   collegeProfile.state,
  preferredDepartments: collegeProfile.departments.slice(0, 3),
  interviewMode:      'In-Person',
  interviewDuration:  '45',
  autoSchedule:       false,
}

const DEPT_OPTIONS = [
  'Computer Science & Engineering',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Chemical Engineering',
  'Biotechnology',
  'Mathematics',
  'Physics',
]

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS }
  } catch { return { ...DEFAULTS } }
}

function validate(form) {
  const e = {}
  if (!form.name.trim())  e.name  = 'Name is required'
  if (!form.email.trim()) e.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
  if (form.phone && !/^[+\d\s\-()]{7,15}$/.test(form.phone)) e.phone = 'Enter a valid phone number'
  if (!form.institutionName.trim()) e.institutionName = 'Institution name is required'
  return e
}

export default function CollegeSettings() {
  const { toasts, toast, dismiss } = useToast()

  const [form,   setForm]   = useState(load)
  const [saved,  setSaved]  = useState({ ...load() })
  const [errors, setErrors] = useState({})
  const [dirty,  setDirty]  = useState(false)

  const set = useCallback((key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    setDirty(true)
  }, [])

  useEffect(() => {
    setDirty(JSON.stringify(form) !== JSON.stringify(saved))
  }, [form, saved])

  const handleSave = () => {
    const e = validate(form)
    setErrors(e)
    if (Object.keys(e).length) return
    localStorage.setItem(LS_KEY, JSON.stringify(form))
    setSaved({ ...form })
    setDirty(false)
    toast({ type: 'success', title: 'Settings saved', message: 'Your preferences have been updated.' })
  }

  const handleDiscard = () => {
    setForm({ ...saved })
    setErrors({})
    setDirty(false)
  }

  const toggleDept = (dept) => {
    const cur = form.preferredDepartments
    const next = cur.includes(dept) ? cur.filter(d => d !== dept) : [...cur, dept]
    set('preferredDepartments', next)
  }

  const initials = collegeProfile.logo || 'CL'

  return (
    <div className="space-y-5 max-w-2xl">

      <div>
        <h1 className="text-xl font-bold text-moss-700">Settings</h1>
        <p className="text-sm text-moss-400 mt-0.5">Manage your institution account and dashboard preferences.</p>
      </div>

      {dirty && <UnsavedBanner onSave={handleSave} onCancel={handleDiscard} />}

      {/* ── 1. Account Information ── */}
      <SettingsSection title="Account Information" description="Contact person details for this institution account.">
        <AvatarBlock initials={initials} color="bg-moss-700" name={form.name || 'College Admin'} />
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Contact Person Name" required error={errors.name}>
            <TextInput value={form.name} onChange={v => set('name', v)} placeholder="Full name" />
          </Field>
          <Field label="Designation">
            <TextInput value={form.designation} onChange={v => set('designation', v)} placeholder="e.g. Dean of Industry Relations" />
          </Field>
          <Field label="Email Address" required error={errors.email}>
            <TextInput value={form.email} onChange={v => set('email', v)} placeholder="you@institution.ac.in" type="email" />
          </Field>
          <Field label="Phone Number" error={errors.phone}>
            <TextInput value={form.phone} onChange={v => set('phone', v)} placeholder="+91 80 2293 2000" />
          </Field>
        </div>
      </SettingsSection>

      {/* ── 2. Notification Preferences ── */}
      <SettingsSection title="Notification Preferences" description="Choose which notifications you receive.">
        <Toggle
          label="Interview Notifications"
          description="Get notified when interviews are scheduled, rescheduled, or cancelled."
          checked={form.notifInterview}
          onChange={v => set('notifInterview', v)}
        />
        <Toggle
          label="Verification Notifications"
          description="Updates when experts complete verification or are approved."
          checked={form.notifVerification}
          onChange={v => set('notifVerification', v)}
        />
        <Toggle
          label="Collaboration Notifications"
          description="Alerts when experts respond to your collaboration requests."
          checked={form.notifCollaboration}
          onChange={v => set('notifCollaboration', v)}
        />
        <Toggle
          label="Email Notifications"
          description="Receive a daily digest of notifications via email."
          checked={form.notifEmail}
          onChange={v => set('notifEmail', v)}
        />
      </SettingsSection>

      {/* ── 3. Appearance ── */}
      <SettingsSection title="Appearance" description="Customize how the dashboard looks.">
        <Field label="Theme">
          <SelectInput
            value={form.theme}
            onChange={v => set('theme', v)}
            options={[
              { value: 'system', label: 'System Default' },
              { value: 'light',  label: 'Light' },
              { value: 'dark',   label: 'Dark (coming soon)' },
            ]}
          />
        </Field>
        <p className="text-[10px] text-moss-400">Dark mode is not yet available. System default follows your OS preference.</p>
      </SettingsSection>

      {/* ── 4. College-Specific Settings ── */}
      <SettingsSection title="Institution Settings" description="Details and preferences for your institution.">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Institution Name" required error={errors.institutionName}>
            <TextInput value={form.institutionName} onChange={v => set('institutionName', v)} placeholder="Full institution name" />
          </Field>
          <Field label="Website">
            <TextInput value={form.institutionWebsite} onChange={v => set('institutionWebsite', v)} placeholder="https://institution.ac.in" />
          </Field>
          <Field label="City">
            <TextInput value={form.institutionCity} onChange={v => set('institutionCity', v)} placeholder="City" />
          </Field>
          <Field label="State">
            <TextInput value={form.institutionState} onChange={v => set('institutionState', v)} placeholder="State" />
          </Field>
        </div>

        {/* Department preferences */}
        <div>
          <p className="text-xs font-semibold text-moss-600 mb-1">Preferred Departments</p>
          <p className="text-[10px] text-moss-400 mb-3">Select departments that most frequently engage with experts.</p>
          <div className="flex flex-wrap gap-2">
            {DEPT_OPTIONS.map(dept => (
              <button
                key={dept}
                type="button"
                onClick={() => toggleDept(dept)}
                className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${
                  form.preferredDepartments.includes(dept)
                    ? 'bg-sage-500 text-white border-sage-500'
                    : 'bg-white text-moss-500 border-sand-200 hover:border-sage-300'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {/* Interview preferences */}
        <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-sand-100">
          <Field label="Default Interview Mode">
            <SelectInput
              value={form.interviewMode}
              onChange={v => set('interviewMode', v)}
              options={[
                { value: 'In-Person', label: 'In-Person' },
                { value: 'Online',    label: 'Online / Video Call' },
                { value: 'Hybrid',    label: 'Hybrid' },
              ]}
            />
          </Field>
          <Field label="Default Interview Duration (minutes)">
            <SelectInput
              value={form.interviewDuration}
              onChange={v => set('interviewDuration', v)}
              options={[
                { value: '30', label: '30 minutes' },
                { value: '45', label: '45 minutes' },
                { value: '60', label: '60 minutes' },
                { value: '90', label: '90 minutes' },
              ]}
            />
          </Field>
        </div>
        <Toggle
          label="Auto-suggest Interview Slots"
          description="Automatically suggest available time slots when scheduling interviews."
          checked={form.autoSchedule}
          onChange={v => set('autoSchedule', v)}
        />
      </SettingsSection>

      {/* ── Footer actions ── */}
      <div className="flex items-center justify-end gap-3 pb-6">
        <button onClick={handleDiscard} disabled={!dirty} className="btn-outline text-sm disabled:opacity-40">
          Discard Changes
        </button>
        <button onClick={handleSave} className="btn-primary text-sm">
          Save Changes
        </button>
      </div>

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  )
}
