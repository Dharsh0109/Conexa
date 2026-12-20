import { useState } from 'react'
import { Plus, Pencil, Trash2, Check, X, Github, ExternalLink, Tag } from 'lucide-react'
import { projects as initialProjects } from '../../data/expertMockData.js'

const blank = {
  id: null, title: '', description: '', technologies: [],
  githubUrl: '', liveUrl: '', status: 'active', year: '',
}

const statusColor = {
  active:    'bg-sage-100 text-sage-700',
  completed: 'bg-moss-100 text-moss-700',
  archived:  'bg-sand-100 text-moss-400',
}

function Field({ label, value, onChange, type = 'text', placeholder, rows }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-moss-500">{label}</label>
      {type === 'textarea' ? (
        <textarea rows={rows ?? 3} value={value} onChange={e => onChange(e.target.value)}
          placeholder={placeholder} className="input-base resize-none text-sm" />
      ) : (
        <input type={type} value={value} onChange={e => onChange(e.target.value)}
          placeholder={placeholder} className="input-base text-sm" />
      )}
    </div>
  )
}

export default function ExpertProjects() {
  const [projects, setProjects] = useState(initialProjects)
  const [editing, setEditing]   = useState(null)
  const [adding, setAdding]     = useState(false)

  const save = (proj) => {
    if (proj.id) setProjects(projects.map(p => p.id === proj.id ? proj : p))
    else setProjects([...projects, { ...proj, id: Date.now() }])
    setEditing(null)
    setAdding(false)
  }

  const remove = (id) => setProjects(projects.filter(p => p.id !== id))

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-moss-700">Projects & Portfolio</h2>
          <p className="text-sm text-moss-400 mt-0.5">{projects.length} projects in your portfolio.</p>
        </div>
        {!adding && !editing && (
          <button onClick={() => setAdding(true)} className="btn-primary flex items-center gap-2">
            <Plus size={14} /> Add Project
          </button>
        )}
      </div>

      {adding && (
        <ProjectForm initial={blank} onSave={save} onCancel={() => setAdding(false)} />
      )}

      <div className="space-y-4">
        {projects.map(proj => (
          editing?.id === proj.id ? (
            <ProjectForm key={proj.id} initial={editing} onSave={save} onCancel={() => setEditing(null)} />
          ) : (
            <div key={proj.id} className="card p-5 hover:shadow-panel transition-shadow">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold text-moss-800">{proj.title}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${statusColor[proj.status]}`}>
                      {proj.status}
                    </span>
                    <span className="text-[10px] text-moss-400">{proj.year}</span>
                  </div>
                  <p className="text-xs text-moss-500 mt-2 leading-relaxed">{proj.description}</p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {proj.technologies.map(t => (
                      <span key={t} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-sand-100 text-moss-500 text-[10px] font-medium">
                        <Tag size={9} />{t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 mt-3">
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs text-moss-500 hover:text-moss-700 transition-colors">
                        <Github size={13} /> GitHub
                      </a>
                    )}
                    {proj.liveUrl && (
                      <a href={proj.liveUrl} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs text-sage-600 hover:text-sage-800 transition-colors">
                        <ExternalLink size={13} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <button onClick={() => setEditing(proj)} className="p-1.5 rounded hover:bg-sand-100 text-moss-400 hover:text-moss-600 transition-colors"><Pencil size={14} /></button>
                  <button onClick={() => remove(proj.id)} className="p-1.5 rounded hover:bg-terracotta-50 text-moss-400 hover:text-terracotta-500 transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  )
}

function ProjectForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({
    ...initial,
    technologies: Array.isArray(initial.technologies) ? initial.technologies.join(', ') : '',
  })
  const s = k => v => setForm(f => ({ ...f, [k]: v }))

  const handleSave = () => {
    const techs = form.technologies.split(',').map(t => t.trim()).filter(Boolean)
    onSave({ ...form, technologies: techs, id: initial.id })
  }

  return (
    <div className="card p-5 border-2 border-sage-300 bg-sage-50 space-y-4">
      <p className="text-sm font-semibold text-moss-700">{form.id ? 'Edit Project' : 'Add Project'}</p>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Project Title"  value={form.title}  onChange={s('title')}  placeholder="My Awesome Project" />
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-moss-500">Status</label>
          <select value={form.status} onChange={e => s('status')(e.target.value)} className="input-base text-sm">
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="archived">Archived</option>
          </select>
        </div>
        <Field label="Year" value={form.year} onChange={s('year')} placeholder="2024" />
        <Field label="Technologies (comma-separated)" value={form.technologies} onChange={s('technologies')} placeholder="Python, TensorFlow, Docker" />
        <Field label="GitHub URL"  value={form.githubUrl} onChange={s('githubUrl')} placeholder="https://github.com/user/repo" />
        <Field label="Live URL"    value={form.liveUrl}   onChange={s('liveUrl')}   placeholder="https://demo.example.com" />
        <div className="sm:col-span-2">
          <Field label="Description" value={form.description} onChange={s('description')} type="textarea" placeholder="Describe the project, its goals and your role…" />
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={handleSave} className="btn-primary text-xs py-1.5 flex items-center gap-1.5"><Check size={13} /> Save</button>
        <button onClick={onCancel}   className="btn-outline text-xs py-1.5 flex items-center gap-1.5"><X size={13} /> Cancel</button>
      </div>
    </div>
  )
}
