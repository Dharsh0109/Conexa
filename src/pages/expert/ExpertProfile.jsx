import { useState } from 'react'
import { Plus, Pencil, Trash2, Check, X, GraduationCap, Briefcase } from 'lucide-react'
import { expertProfile } from '../../data/expertMockData.js'

function SectionCard({ title, children }) {
  return (
    <div className="card p-6 space-y-4">
      <p className="text-sm font-semibold text-moss-700 border-b border-sand-200 pb-3">{title}</p>
      {children}
    </div>
  )
}

function Field({ label, value, onChange, type = 'text', placeholder }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-moss-500">{label}</label>
      {type === 'textarea' ? (
        <textarea
          rows={4}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="input-base resize-none text-sm"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="input-base text-sm"
        />
      )}
    </div>
  )
}

export default function ExpertProfile() {
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    name:     expertProfile.name,
    headline: expertProfile.headline,
    email:    expertProfile.email,
    phone:    expertProfile.phone,
    location: expertProfile.location,
    website:  expertProfile.website,
    linkedin: expertProfile.linkedin,
    summary:  expertProfile.summary,
  })

  const [education, setEducation] = useState(expertProfile.education)
  const [experience, setExperience] = useState(expertProfile.experience)
  const [editingEdu, setEditingEdu] = useState(null)
  const [editingExp, setEditingExp] = useState(null)

  const blankEdu = { id: null, degree: '', institution: '', year: '', grade: '' }
  const blankExp = { id: null, role: '', company: '', duration: '', description: '' }

  const set = (key) => (val) => setForm(f => ({ ...f, [key]: val }))

  const saveEdu = (item) => {
    if (item.id) setEducation(education.map(e => e.id === item.id ? item : e))
    else setEducation([...education, { ...item, id: Date.now() }])
    setEditingEdu(null)
  }

  const saveExp = (item) => {
    if (item.id) setExperience(experience.map(e => e.id === item.id ? item : e))
    else setExperience([...experience, { ...item, id: Date.now() }])
    setEditingExp(null)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-moss-700">My Profile</h2>
          <p className="text-sm text-moss-400 mt-0.5">Keep your profile up to date to attract the best opportunities.</p>
        </div>
        <button onClick={handleSave} className={`btn-primary flex items-center gap-2 ${saved ? 'bg-sage-600' : ''}`}>
          {saved ? <><Check size={14} /> Saved!</> : 'Save Changes'}
        </button>
      </div>

      {/* Avatar */}
      <div className="card p-5 flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-sage-500 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
          {expertProfile.avatar}
        </div>
        <div>
          <p className="text-sm font-semibold text-moss-700">{form.name}</p>
          <p className="text-xs text-moss-400 mt-0.5">{form.headline}</p>
          <button className="btn-outline text-xs py-1 px-3 mt-2">Change Photo</button>
        </div>
      </div>

      {/* Personal details */}
      <SectionCard title="Personal Details">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full Name"    value={form.name}     onChange={set('name')}     placeholder="Your full name" />
          <Field label="Email"        value={form.email}    onChange={set('email')}    type="email" placeholder="you@example.com" />
          <Field label="Phone"        value={form.phone}    onChange={set('phone')}    placeholder="+91 XXXXX XXXXX" />
          <Field label="Location"     value={form.location} onChange={set('location')} placeholder="City, State" />
          <Field label="Website"      value={form.website}  onChange={set('website')}  placeholder="https://yoursite.com" />
          <Field label="LinkedIn URL" value={form.linkedin} onChange={set('linkedin')} placeholder="linkedin.com/in/yourname" />
        </div>
      </SectionCard>

      {/* Headline & Summary */}
      <SectionCard title="Professional Headline & Summary">
        <Field label="Headline" value={form.headline} onChange={set('headline')} placeholder="e.g. Senior ML Engineer | Ex-Google" />
        <Field label="Summary"  value={form.summary}  onChange={set('summary')}  type="textarea" placeholder="Write a short professional summary…" />
      </SectionCard>

      {/* Education */}
      <SectionCard title="Education">
        <div className="space-y-3">
          {education.map(edu => (
            editingEdu?.id === edu.id ? (
              <EduForm key={edu.id} initial={editingEdu} onSave={saveEdu} onCancel={() => setEditingEdu(null)} />
            ) : (
              <div key={edu.id} className="flex items-start justify-between gap-3 p-3 rounded-lg bg-sand-50 border border-sand-100">
                <div className="flex items-start gap-3">
                  <GraduationCap size={16} className="text-sage-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-moss-700">{edu.degree}</p>
                    <p className="text-xs text-moss-400">{edu.institution} · {edu.year} · {edu.grade}</p>
                  </div>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <button onClick={() => setEditingEdu(edu)} className="p-1.5 rounded hover:bg-sand-200 text-moss-400 hover:text-moss-600 transition-colors"><Pencil size={13} /></button>
                  <button onClick={() => setEducation(education.filter(e => e.id !== edu.id))} className="p-1.5 rounded hover:bg-terracotta-50 text-moss-400 hover:text-terracotta-500 transition-colors"><Trash2 size={13} /></button>
                </div>
              </div>
            )
          ))}
          {editingEdu?.id === null && (
            <EduForm initial={editingEdu} onSave={saveEdu} onCancel={() => setEditingEdu(null)} />
          )}
          {!editingEdu && (
            <button onClick={() => setEditingEdu(blankEdu)} className="btn-outline text-xs py-1.5 flex items-center gap-1.5">
              <Plus size={13} /> Add Education
            </button>
          )}
        </div>
      </SectionCard>

      {/* Experience */}
      <SectionCard title="Work Experience">
        <div className="space-y-3">
          {experience.map(exp => (
            editingExp?.id === exp.id ? (
              <ExpForm key={exp.id} initial={editingExp} onSave={saveExp} onCancel={() => setEditingExp(null)} />
            ) : (
              <div key={exp.id} className="flex items-start justify-between gap-3 p-3 rounded-lg bg-sand-50 border border-sand-100">
                <div className="flex items-start gap-3">
                  <Briefcase size={16} className="text-terracotta-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-moss-700">{exp.role} · {exp.company}</p>
                    <p className="text-xs text-moss-400">{exp.duration}</p>
                    <p className="text-xs text-moss-500 mt-1">{exp.description}</p>
                  </div>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <button onClick={() => setEditingExp(exp)} className="p-1.5 rounded hover:bg-sand-200 text-moss-400 hover:text-moss-600 transition-colors"><Pencil size={13} /></button>
                  <button onClick={() => setExperience(experience.filter(e => e.id !== exp.id))} className="p-1.5 rounded hover:bg-terracotta-50 text-moss-400 hover:text-terracotta-500 transition-colors"><Trash2 size={13} /></button>
                </div>
              </div>
            )
          ))}
          {editingExp?.id === null && (
            <ExpForm initial={editingExp} onSave={saveExp} onCancel={() => setEditingExp(null)} />
          )}
          {!editingExp && (
            <button onClick={() => setEditingExp(blankExp)} className="btn-outline text-xs py-1.5 flex items-center gap-1.5">
              <Plus size={13} /> Add Experience
            </button>
          )}
        </div>
      </SectionCard>
    </div>
  )
}

function EduForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({ ...initial })
  const s = k => v => setForm(f => ({ ...f, [k]: v }))
  return (
    <div className="p-4 rounded-lg border border-sage-300 bg-sage-50 space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="Degree"      value={form.degree}      onChange={s('degree')}      placeholder="B.Tech in CS" />
        <Field label="Institution" value={form.institution} onChange={s('institution')} placeholder="IIT Bombay" />
        <Field label="Year"        value={form.year}        onChange={s('year')}        placeholder="2024" />
        <Field label="Grade/CGPA"  value={form.grade}       onChange={s('grade')}       placeholder="9.0 CGPA" />
      </div>
      <div className="flex gap-2">
        <button onClick={() => onSave(form)} className="btn-primary text-xs py-1.5"><Check size={13} /> Save</button>
        <button onClick={onCancel} className="btn-outline text-xs py-1.5"><X size={13} /> Cancel</button>
      </div>
    </div>
  )
}

function ExpForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({ ...initial })
  const s = k => v => setForm(f => ({ ...f, [k]: v }))
  return (
    <div className="p-4 rounded-lg border border-sage-300 bg-sage-50 space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="Role"     value={form.role}     onChange={s('role')}     placeholder="Senior Engineer" />
        <Field label="Company"  value={form.company}  onChange={s('company')}  placeholder="Google" />
        <Field label="Duration" value={form.duration} onChange={s('duration')} placeholder="Jan 2020 – Dec 2023" />
      </div>
      <Field label="Description" value={form.description} onChange={s('description')} type="textarea" placeholder="Describe your responsibilities…" />
      <div className="flex gap-2">
        <button onClick={() => onSave(form)} className="btn-primary text-xs py-1.5"><Check size={13} /> Save</button>
        <button onClick={onCancel} className="btn-outline text-xs py-1.5"><X size={13} /> Cancel</button>
      </div>
    </div>
  )
}
