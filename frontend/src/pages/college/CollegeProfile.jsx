import { useState } from 'react'
import { Check, Plus, X } from 'lucide-react'
import { collegeProfile as initial } from '../../data/collegeMockData.js'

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

function SectionCard({ title, children }) {
  return (
    <div className="card p-6 space-y-4">
      <p className="text-sm font-semibold text-moss-700 border-b border-sand-200 pb-3">{title}</p>
      {children}
    </div>
  )
}

export default function CollegeProfile() {
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    name:        initial.name,
    shortName:   initial.shortName,
    type:        initial.type,
    affiliation: initial.affiliation,
    established: initial.established,
    naacGrade:   initial.naacGrade,
    nirfRank:    initial.nirfRank,
    website:     initial.website,
    email:       initial.email,
    phone:       initial.phone,
    address:     initial.address,
    city:        initial.city,
    state:       initial.state,
    pincode:     initial.pincode,
    about:       initial.about,
  })
  const [contact, setContact] = useState({ ...initial.contactPerson })
  const [departments, setDepartments] = useState([...initial.departments])
  const [newDept, setNewDept] = useState('')

  const set = key => val => setForm(f => ({ ...f, [key]: val }))
  const setC = key => val => setContact(c => ({ ...c, [key]: val }))

  const addDept = () => {
    if (newDept.trim()) { setDepartments([...departments, newDept.trim()]); setNewDept('') }
  }

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500) }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-moss-700">College Profile</h2>
          <p className="text-sm text-moss-400 mt-0.5">Keep your institution profile accurate to attract the right experts.</p>
        </div>
        <button onClick={handleSave} className={`btn-primary flex items-center gap-2 ${saved ? 'bg-sage-600' : ''}`}>
          {saved ? <><Check size={14} /> Saved!</> : 'Save Changes'}
        </button>
      </div>

      {/* Logo / identity */}
      <div className="card p-5 flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-moss-700 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
          {initial.logo}
        </div>
        <div>
          <p className="text-sm font-semibold text-moss-700">{form.name}</p>
          <p className="text-xs text-moss-400 mt-0.5">{form.type} · NAAC {form.naacGrade} · NIRF #{form.nirfRank}</p>
          <button className="btn-outline text-xs py-1 px-3 mt-2">Change Logo</button>
        </div>
      </div>

      {/* Basic info */}
      <SectionCard title="Institution Details">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Field label="Full Institution Name" value={form.name} onChange={set('name')} placeholder="Indian Institute of Technology…" />
          </div>
          <Field label="Short Name / Abbreviation" value={form.shortName}   onChange={set('shortName')}   placeholder="IIT Bangalore" />
          <Field label="Institution Type"           value={form.type}        onChange={set('type')}        placeholder="Autonomous Institute" />
          <Field label="Affiliation"                value={form.affiliation} onChange={set('affiliation')} placeholder="Ministry of Education…" />
          <Field label="Established Year"           value={form.established} onChange={set('established')} placeholder="1959" />
          <Field label="NAAC Grade"                 value={form.naacGrade}   onChange={set('naacGrade')}   placeholder="A++" />
          <Field label="NIRF Rank"                  value={form.nirfRank}    onChange={set('nirfRank')}    placeholder="3" />
          <Field label="Website"                    value={form.website}     onChange={set('website')}     placeholder="https://college.ac.in" />
          <Field label="Official Email"             value={form.email}       onChange={set('email')}       type="email" placeholder="info@college.ac.in" />
        </div>
      </SectionCard>

      {/* Address */}
      <SectionCard title="Address">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Field label="Full Address" value={form.address} onChange={set('address')} placeholder="Campus Road, City – 000000" />
          </div>
          <Field label="City"    value={form.city}    onChange={set('city')}    placeholder="Bengaluru" />
          <Field label="State"   value={form.state}   onChange={set('state')}   placeholder="Karnataka" />
          <Field label="Pincode" value={form.pincode} onChange={set('pincode')} placeholder="560012" />
          <Field label="Phone"   value={form.phone}   onChange={set('phone')}   placeholder="+91 XXXXX XXXXX" />
        </div>
      </SectionCard>

      {/* About */}
      <SectionCard title="About the Institution">
        <Field label="Description" value={form.about} onChange={set('about')} type="textarea"
          placeholder="Describe your institution, its mission, and collaboration goals…" />
      </SectionCard>

      {/* Contact person */}
      <SectionCard title="Primary Contact Person">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full Name"    value={contact.name}        onChange={setC('name')}        placeholder="Prof. Name" />
          <Field label="Designation"  value={contact.designation} onChange={setC('designation')} placeholder="Dean of Industry Relations" />
          <Field label="Email"        value={contact.email}       onChange={setC('email')}       type="email" placeholder="dean@college.ac.in" />
          <Field label="Phone"        value={contact.phone}       onChange={setC('phone')}       placeholder="+91 XXXXX XXXXX" />
        </div>
      </SectionCard>

      {/* Departments */}
      <SectionCard title="Departments">
        <div className="flex flex-wrap gap-2">
          {departments.map((dept, i) => (
            <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sand-100 border border-sand-200 text-xs text-moss-700">
              {dept}
              <button onClick={() => setDepartments(departments.filter((_, j) => j !== i))}
                className="text-moss-400 hover:text-terracotta-500 transition-colors">
                <X size={11} />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2 mt-2">
          <input
            value={newDept}
            onChange={e => setNewDept(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addDept()}
            placeholder="Add department…"
            className="input-base text-sm flex-1"
          />
          <button onClick={addDept} className="btn-outline flex items-center gap-1.5 text-xs">
            <Plus size={13} /> Add
          </button>
        </div>
      </SectionCard>
    </div>
  )
}
