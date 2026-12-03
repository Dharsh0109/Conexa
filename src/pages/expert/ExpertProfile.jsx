import { useState } from 'react'
import { Plus, Pencil, Trash2, Check, X, GraduationCap, Briefcase } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'

const DOMAINS = [
  'Artificial Intelligence', 'Cloud & DevOps', 'Data Science', 'Cybersecurity',
  'Blockchain & Web3', 'Robotics & Embedded Systems', 'Product Management',
  'Quantum Computing', 'Full Stack Development', 'Mobile Development', 'Other',
]

const ENGAGEMENT_TYPES = [
  'Project Mentoring', 'Workshops', 'Guest Lectures',
  'Curriculum Design', 'Research Advisory', 'Ongoing Retainer',
]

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
        <textarea rows={4} value={value} onChange={e => onChange(e.target.value)}
          placeholder={placeholder} className="input-base resize-none text-sm" />
      ) : (
        <input type={type} value={value} onChange={e => onChange(e.target.value)}
          placeholder={placeholder} className="input-base text-sm" />
      )}
    </div>
  )
}

export default function ExpertProfile() {
  const { user, saveExpertProfile } = useAuth()
  const [saved, setSaved] = useState(false)

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'EX'

  const [form, setForm] = useState({
    name:        user?.name  ?? '',
    email:       user?.email ?? '',
    headline:    '',
    phone:       '',
    location:    '',
    website:     '',
    linkedin:    '',
    githubUrl:   '',
    summary:     '',
    domain:      '',
    experience:  '',
    availability:'available',
    hourlyRate:  '',
  })

  const [skills,          setSkills]          = useState([])
  const [skillInput,      setSkillInput]      = useState('')
  const [certifications,  setCertifications]  = useState([])
  const [certInput,       setCertInput]       = useState('')
  const [engagementTypes, setEngagementTypes] = useState([])
  const [education,       setEducation]       = useState([])
  const [experience,      setExperience]      = useState([])
  const [editingEdu,      setEditingEdu]      = useState(null)
  const [editingExp,      setEditingExp]      = useState(null)

  const blankEdu = { id: null, degree: '', institution: '', year: '', grade: '' }
  const blankExp = { id: null, role: '', company: '', duration: '', description: '' }
  const set = key => val => setForm(f => ({ ...f, [key]: val }))

  const addSkill = () => {
    const s = skillInput.trim()
    if (s && !skills.includes(s)) setSkills([...skills, s])
    setSkillInput('')
  }

  const addCert = () => {
    const c = certInput.trim()
    if (c && !certifications.includes(c)) setCertifications([...certifications, c])
    setCertInput('')
  }

  const toggleEngagement = (type) => {
    setEngagementTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    )
  }

  const saveEdu = item => {
    if (item.id) setEducation(education.map(e => e.id === item.id ? item : e))
    else setEducation([...education, { ...item, id: Date.now() }])
    setEditingEdu(null)
  }

  const saveExp = item => {
    if (item.id) setExperience(experience.map(e => e.id === item.id ? item : e))
    else setExperience([...experience, { ...item, id: Date.now() }])
    setEditingExp(null)
  }

  const handleSave = () => {
    // Persist to shared registry so institutions can discover this expert
    saveExpertProfile({
      ...form,
      experience:      parseInt(form.experience) || 0,
      skills,
      certifications,
      engagementTypes,
      education,
      workExperience:  experience,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-moss-700">My Profile</h2>
          <p className="text-sm text-moss-400 mt-0.5">
            Fill in your details and click Save — your profile will be visible to institutions.
          </p>
        </div>
        <button onClick={handleSave} className={`btn-primary flex items-center gap-2 ${saved ? 'bg-sage-600' : ''}`}>
          {saved ? <><Check size={14} /> Saved &amp; Published!</> : 'Save Changes'}
        </button>
      </div>

      {saved && (
        <div className="rounded-xl bg-sage-50 border border-sage-200 px-4 py-3 text-sm text-sage-700 flex items-center gap-2">
          <Check size={15} />
          Your profile is now visible to institutions in Discover Experts.
        </div>
      )}

      {/* Avatar */}
      <div className="card p-5 flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-sage-500 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
          {initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-moss-700">{form.name || 'Your Name'}</p>
          <p className="text-xs text-moss-400 mt-0.5">{form.headline || 'Your headline will appear here'}</p>
        </div>
      </div>

      {/* Personal details */}
      <SectionCard title="Personal Details">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full Name"    value={form.name}      onChange={set('name')}      placeholder="Your full name" />
          <Field label="Email"        value={form.email}     onChange={set('email')}     type="email" placeholder="you@example.com" />
          <Field label="Phone"        value={form.phone}     onChange={set('phone')}     placeholder="+91 XXXXX XXXXX" />
          <Field label="Location"     value={form.location}  onChange={set('location')}  placeholder="City, State" />
          <Field label="Website"      value={form.website}   onChange={set('website')}   placeholder="https://yoursite.com" />
          <Field label="LinkedIn URL" value={form.linkedin}  onChange={set('linkedin')}  placeholder="linkedin.com/in/yourname" />
          <Field label="GitHub URL"   value={form.githubUrl} onChange={set('githubUrl')} placeholder="github.com/username" />
          <Field label="Hourly Rate"  value={form.hourlyRate}onChange={set('hourlyRate')}placeholder="e.g. ₹3,000" />
        </div>
      </SectionCard>

      {/* Headline & Summary */}
      <SectionCard title="Professional Headline & Summary">
        <Field label="Headline" value={form.headline} onChange={set('headline')} placeholder="e.g. Senior ML Engineer | Ex-Google" />
        <Field label="Summary"  value={form.summary}  onChange={set('summary')}  type="textarea" placeholder="Write a short professional summary…" />
      </SectionCard>

      {/* Domain & Experience */}
      <SectionCard title="Domain & Experience">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-moss-500">Primary Domain</label>
            <select value={form.domain} onChange={e => set('domain')(e.target.value)} className="input-base text-sm">
              <option value="">Select domain</option>
              {DOMAINS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <Field label="Years of Experience" value={form.experience} onChange={set('experience')} type="number" placeholder="e.g. 8" />
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-moss-500">Availability</label>
            <select value={form.availability} onChange={e => set('availability')(e.target.value)} className="input-base text-sm">
              <option value="available">Available</option>
              <option value="limited">Limited</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>
        </div>
      </SectionCard>

      {/* Skills */}
      <SectionCard title="Skills">
        <div className="flex gap-2">
          <input value={skillInput} onChange={e => setSkillInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())}
            placeholder="Type a skill and press Enter" className="input-base text-sm flex-1" />
          <button onClick={addSkill} className="btn-outline text-xs px-3">Add</button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {skills.map(s => (
            <span key={s} className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-sand-100 border border-sand-200 text-moss-700">
              {s}
              <button onClick={() => setSkills(skills.filter(x => x !== s))} className="text-moss-400 hover:text-terracotta-500">
                <X size={11} />
              </button>
            </span>
          ))}
          {skills.length === 0 && <p className="text-xs text-moss-400">No skills added yet.</p>}
        </div>
      </SectionCard>

      {/* Certifications */}
      <SectionCard title="Certifications">
        <div className="flex gap-2">
          <input value={certInput} onChange={e => setCertInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addCert())}
            placeholder="e.g. AWS Solutions Architect" className="input-base text-sm flex-1" />
          <button onClick={addCert} className="btn-outline text-xs px-3">Add</button>
        </div>
        <div className="space-y-1.5 mt-2">
          {certifications.map(c => (
            <div key={c} className="flex items-center justify-between px-3 py-2 rounded-lg bg-sand-50 border border-sand-100">
              <span className="text-xs text-moss-700">{c}</span>
              <button onClick={() => setCertifications(certifications.filter(x => x !== c))} className="text-moss-400 hover:text-terracotta-500"><X size={12} /></button>
            </div>
          ))}
          {certifications.length === 0 && <p className="text-xs text-moss-400">No certifications added yet.</p>}
        </div>
      </SectionCard>

      {/* Engagement types */}
      <SectionCard title="Available For">
        <div className="flex flex-wrap gap-2">
          {ENGAGEMENT_TYPES.map(type => (
            <button key={type} type="button" onClick={() => toggleEngagement(type)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors
                ${engagementTypes.includes(type)
                  ? 'bg-sage-500 border-sage-500 text-white'
                  : 'bg-white border-sand-200 text-moss-600 hover:bg-sand-50'}`}>
              {type}
            </button>
          ))}
        </div>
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
          {editingEdu?.id === null && <EduForm initial={editingEdu} onSave={saveEdu} onCancel={() => setEditingEdu(null)} />}
          {!editingEdu && (
            <button onClick={() => setEditingEdu(blankEdu)} className="btn-outline text-xs py-1.5 flex items-center gap-1.5">
              <Plus size={13} /> Add Education
            </button>
          )}
        </div>
      </SectionCard>

      {/* Work Experience */}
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
          {editingExp?.id === null && <ExpForm initial={editingExp} onSave={saveExp} onCancel={() => setEditingExp(null)} />}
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
