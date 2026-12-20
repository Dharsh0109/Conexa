import { useState, useEffect, useCallback } from 'react'
import { expertProfile } from '../../data/expertMockData.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { useToast } from '../../hooks/useToast.js'
import { ToastContainer } from '../../components/dashboard/ToastNotification.jsx'
import {
  SettingsSection, Field, TextInput, SelectInput, Toggle, AvatarBlock, UnsavedBanner,
} from '../../components/dashboard/SettingsComponents.jsx'

const LS_KEY = 'conexa_expert_settings'

const DEFAULTS = {
  // Account
  name:         expertProfile.name,
  email:        expertProfile.email,
  phone:        expertProfile.phone,
  location:     expertProfile.location,
  // Notifications
  notifInterview:      true,
  notifVerification:   true,
  notifCollaboration:  true,
  notifEmail:          false,
  // Appearance
  theme: 'system',
  // Expert-specific
  profileVisibility: 'public',
  availabilityStatus: 'available',
  opportunityTypes: ['Project Mentoring', 'Workshop', 'Guest Lecture', 'Curriculum Design'],
  minBudget: '',
  preferredDomains: '',
}

const OPPORTUNITY_OPTIONS = ['Project Mentoring', 'Workshop', 'Guest Lecture', 'Curriculum Design']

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
  return e
}

export default function ExpertSettings() {
  const { user } = useAuth()
  const { toasts, toast, dismiss } = useToast()

  const [form,    setForm]    = useState(load)
  const [saved,   setSaved]   = useState({ ...load() })
  const [errors,  setErrors]  = useState({})
  const [dirty,   setDirty]   = useState(false)

  const set = useCallback((key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    setDirty(true)
  }, [])

  // Sync dirty flag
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

  const toggleOpportunity = (type) => {
    const cur = form.opportunityTypes
    const next = cur.includes(type) ? cur.filter(t => t !== type) : [...cur, type]
    set('opportunityTypes', next)
  }

  const initials = form.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'EX'

  return (
    <div className="space-y-5 max-w-2xl">

      <div>
        <h1 className="text-xl font-bold text-moss-700">Settings</h1>
        <p className="text-sm text-moss-400 mt-0.5">Manage your account preferences and expert profile settings.</p>
      </div>

      {dirty && <UnsavedBanner onSave={handleSave} onCancel={handleDiscard} />}

      {/* ── 1. Account Information ── */}
      <SettingsSection title="Account Information" description="Your personal details visible on your profile.">
        <AvatarBlock initials={initials} color="bg-sage-500" name={form.name || 'Expert'} />
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full Name" required error={errors.name}>
            <TextInput value={form.name} onChange={v => set('name', v)} placeholder="Your full name" />
          </Field>
          <Field label="Email Address" required error={errors.email}>
            <TextInput value={form.email} onChange={v => set('email', v)} placeholder="you@example.com" type="email" />
          </Field>
          <Field label="Phone Number" error={errors.phone}>
            <TextInput value={form.phone} onChange={v => set('phone', v)} placeholder="+91 98765 43210" />
          </Field>
          <Field label="Location">
            <TextInput value={form.location} onChange={v => set('location', v)} placeholder="City, State" />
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
          description="Updates on your verification status and admin reviews."
          checked={form.notifVerification}
          onChange={v => set('notifVerification', v)}
        />
        <Toggle
          label="Collaboration Notifications"
          description="Alerts when colleges send collaboration requests."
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

      {/* ── 4. Expert-Specific Settings ── */}
      <SettingsSection title="Expert Preferences" description="Control your visibility and engagement preferences.">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Profile Visibility">
            <SelectInput
              value={form.profileVisibility}
              onChange={v => set('profileVisibility', v)}
              options={[
                { value: 'public',       label: 'Public — visible to all colleges' },
                { value: 'verified',     label: 'Verified colleges only' },
                { value: 'private',      label: 'Private — hidden from discovery' },
              ]}
            />
          </Field>
          <Field label="Availability Status">
            <SelectInput
              value={form.availabilityStatus}
              onChange={v => set('availabilityStatus', v)}
              options={[
                { value: 'available', label: 'Available' },
                { value: 'limited',   label: 'Limited Availability' },
                { value: 'busy',      label: 'Not Available' },
              ]}
            />
          </Field>
          <Field label="Minimum Budget (₹)">
            <TextInput
              value={form.minBudget}
              onChange={v => set('minBudget', v)}
              placeholder="e.g. 10000"
            />
          </Field>
          <Field label="Preferred Domains">
            <TextInput
              value={form.preferredDomains}
              onChange={v => set('preferredDomains', v)}
              placeholder="e.g. AI, Cloud, Data Science"
            />
          </Field>
        </div>

        <div>
          <p className="text-xs font-semibold text-moss-600 mb-2">Opportunity Types</p>
          <p className="text-[10px] text-moss-400 mb-3">Select the types of engagements you are open to.</p>
          <div className="flex flex-wrap gap-2">
            {OPPORTUNITY_OPTIONS.map(type => (
              <button
                key={type}
                type="button"
                onClick={() => toggleOpportunity(type)}
                className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${
                  form.opportunityTypes.includes(type)
                    ? 'bg-sage-500 text-white border-sage-500'
                    : 'bg-white text-moss-500 border-sand-200 hover:border-sage-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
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
