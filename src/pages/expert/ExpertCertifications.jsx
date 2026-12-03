import { useState } from 'react'
import { Plus, Pencil, Trash2, Check, X, ExternalLink, Award, AlertTriangle } from 'lucide-react'
import { certifications as initialCerts } from '../../data/expertMockData.js'

const blank = {
  id: null, name: '', issuer: '', credentialId: '',
  issueDate: '', expiryDate: '', url: '', status: 'active',
}

function Field({ label, value, onChange, type = 'text', placeholder, required }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-moss-500">
        {label}{required && <span className="text-terracotta-400 ml-0.5">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-base text-sm"
      />
    </div>
  )
}

export default function ExpertCertifications() {
  const [certs, setCerts]     = useState(initialCerts)
  const [editing, setEditing] = useState(null)
  const [adding, setAdding]   = useState(false)

  const save = (cert) => {
    if (cert.id) setCerts(certs.map(c => c.id === cert.id ? cert : c))
    else setCerts([...certs, { ...cert, id: Date.now() }])
    setEditing(null)
    setAdding(false)
  }

  const remove = (id) => setCerts(certs.filter(c => c.id !== id))

  const isExpired = (date) => date && new Date(date) < new Date()

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-moss-700">Certifications</h2>
          <p className="text-sm text-moss-400 mt-0.5">{certs.length} certifications · {certs.filter(c => c.status === 'active').length} active</p>
        </div>
        {!adding && !editing && (
          <button onClick={() => setAdding(true)} className="btn-primary flex items-center gap-2">
            <Plus size={14} /> Add Certification
          </button>
        )}
      </div>

      {/* Add form */}
      {adding && (
        <CertForm initial={blank} onSave={save} onCancel={() => setAdding(false)} />
      )}

      {/* List */}
      <div className="space-y-4">
        {certs.map(cert => (
          editing?.id === cert.id ? (
            <CertForm key={cert.id} initial={editing} onSave={save} onCancel={() => setEditing(null)} />
          ) : (
            <div key={cert.id} className={`card p-5 border-l-4 ${isExpired(cert.expiryDate) ? 'border-l-terracotta-400' : 'border-l-sage-500'}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
                    ${isExpired(cert.expiryDate) ? 'bg-terracotta-100' : 'bg-sage-100'}`}>
                    <Award size={18} className={isExpired(cert.expiryDate) ? 'text-terracotta-500' : 'text-sage-600'} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-moss-800">{cert.name}</p>
                    <p className="text-xs text-moss-500 mt-0.5">{cert.issuer}</p>
                    <p className="text-xs text-moss-400 mt-1">
                      ID: <span className="font-mono">{cert.credentialId}</span>
                    </p>
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-moss-400">
                      <span>Issued: {cert.issueDate}</span>
                      {cert.expiryDate && (
                        <span className={isExpired(cert.expiryDate) ? 'text-terracotta-500 font-medium' : ''}>
                          {isExpired(cert.expiryDate) ? '⚠ Expired: ' : 'Expires: '}{cert.expiryDate}
                        </span>
                      )}
                      {!cert.expiryDate && <span>No expiry</span>}
                    </div>
                    {isExpired(cert.expiryDate) && (
                      <div className="flex items-center gap-1.5 mt-2 text-xs text-terracotta-500">
                        <AlertTriangle size={12} /> This certification has expired. Please renew and re-upload.
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  {cert.url && (
                    <a href={cert.url} target="_blank" rel="noreferrer"
                      className="p-1.5 rounded hover:bg-sand-100 text-moss-400 hover:text-sage-600 transition-colors">
                      <ExternalLink size={14} />
                    </a>
                  )}
                  <button onClick={() => setEditing(cert)} className="p-1.5 rounded hover:bg-sand-100 text-moss-400 hover:text-moss-600 transition-colors">
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => remove(cert.id)} className="p-1.5 rounded hover:bg-terracotta-50 text-moss-400 hover:text-terracotta-500 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {/* Document preview placeholder */}
              <div className="mt-4 flex items-center gap-3 p-3 rounded-lg bg-sand-50 border border-dashed border-sand-300">
                <div className="w-8 h-8 rounded bg-sand-200 flex items-center justify-center text-moss-400 text-xs font-bold">PDF</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-moss-600 truncate">{cert.name.replace(/\s+/g, '_')}_certificate.pdf</p>
                  <p className="text-[10px] text-moss-400">Document preview · Click to view</p>
                </div>
                <button className="text-xs text-sage-600 hover:underline flex-shrink-0">Replace</button>
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  )
}

function CertForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({ ...initial })
  const s = k => v => setForm(f => ({ ...f, [k]: v }))

  return (
    <div className="card p-5 border-2 border-sage-300 bg-sage-50 space-y-4">
      <p className="text-sm font-semibold text-moss-700">{form.id ? 'Edit Certification' : 'Add Certification'}</p>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Certification Name" value={form.name}         onChange={s('name')}         placeholder="AWS Solutions Architect" required />
        <Field label="Issuing Organization" value={form.issuer}     onChange={s('issuer')}       placeholder="Amazon Web Services" required />
        <Field label="Credential ID"      value={form.credentialId} onChange={s('credentialId')} placeholder="AWS-SAA-C03-XXXXX" />
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-moss-500">Status</label>
          <select value={form.status} onChange={e => s('status')(e.target.value)} className="input-base text-sm">
            <option value="active">Active</option>
            <option value="expired">Expired</option>
          </select>
        </div>
        <Field label="Issue Date"   value={form.issueDate}  onChange={s('issueDate')}  type="date" />
        <Field label="Expiry Date"  value={form.expiryDate} onChange={s('expiryDate')} type="date" />
        <div className="sm:col-span-2">
          <Field label="Credential URL" value={form.url} onChange={s('url')} placeholder="https://verify.example.com/cert/XXXXX" />
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={() => onSave(form)} className="btn-primary text-xs py-1.5 flex items-center gap-1.5"><Check size={13} /> Save</button>
        <button onClick={onCancel} className="btn-outline text-xs py-1.5 flex items-center gap-1.5"><X size={13} /> Cancel</button>
      </div>
    </div>
  )
}
