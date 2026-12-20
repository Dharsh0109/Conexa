import { useState } from 'react'
import { Plus, Pencil, Trash2, Check, X } from 'lucide-react'
import { skillCategories as initialCategories } from '../../data/expertMockData.js'

const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert']

const levelColor = {
  Beginner:     'bg-sand-100 text-moss-400',
  Intermediate: 'bg-moss-100 text-moss-600',
  Advanced:     'bg-sage-100 text-sage-700',
  Expert:       'bg-sage-500 text-white',
}

export default function ExpertSkills() {
  const [categories, setCategories] = useState(initialCategories)
  const [editing, setEditing] = useState(null)   // { catId, skill }
  const [adding, setAdding]   = useState(null)   // catId

  const updateSkill = (catId, skill) => {
    setCategories(cats => cats.map(c =>
      c.id === catId
        ? { ...c, skills: c.skills.map(s => s.id === skill.id ? skill : s) }
        : c
    ))
    setEditing(null)
  }

  const addSkill = (catId, skill) => {
    setCategories(cats => cats.map(c =>
      c.id === catId
        ? { ...c, skills: [...c.skills, { ...skill, id: Date.now() }] }
        : c
    ))
    setAdding(null)
  }

  const deleteSkill = (catId, skillId) => {
    setCategories(cats => cats.map(c =>
      c.id === catId ? { ...c, skills: c.skills.filter(s => s.id !== skillId) } : c
    ))
  }

  const totalSkills = categories.reduce((acc, c) => acc + c.skills.length, 0)

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-bold text-moss-700">Skills & Expertise</h2>
        <p className="text-sm text-moss-400 mt-0.5">{totalSkills} skills across {categories.length} categories.</p>
      </div>

      <div className="grid gap-5">
        {categories.map(cat => (
          <div key={cat.id} className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold text-moss-700">{cat.category}</p>
              <button
                onClick={() => setAdding(cat.id)}
                className="btn-outline text-xs py-1 px-2.5 flex items-center gap-1"
              >
                <Plus size={12} /> Add Skill
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {cat.skills.map(skill => (
                editing?.catId === cat.id && editing?.skill?.id === skill.id ? (
                  <SkillEditChip
                    key={skill.id}
                    initial={skill}
                    onSave={s => updateSkill(cat.id, s)}
                    onCancel={() => setEditing(null)}
                  />
                ) : (
                  <div
                    key={skill.id}
                    className="group flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-sand-200 bg-white hover:border-sage-300 transition-colors"
                  >
                    <span className="text-xs font-medium text-moss-700">{skill.name}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${levelColor[skill.level]}`}>
                      {skill.level}
                    </span>
                    <div className="hidden group-hover:flex items-center gap-0.5 ml-1">
                      <button
                        onClick={() => setEditing({ catId: cat.id, skill })}
                        className="p-0.5 rounded text-moss-300 hover:text-moss-600 transition-colors"
                        aria-label="Edit skill"
                      >
                        <Pencil size={11} />
                      </button>
                      <button
                        onClick={() => deleteSkill(cat.id, skill.id)}
                        className="p-0.5 rounded text-moss-300 hover:text-terracotta-500 transition-colors"
                        aria-label="Delete skill"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </div>
                )
              ))}

              {adding === cat.id && (
                <SkillAddChip
                  onSave={s => addSkill(cat.id, s)}
                  onCancel={() => setAdding(null)}
                />
              )}
            </div>

            {cat.skills.length === 0 && adding !== cat.id && (
              <p className="text-xs text-moss-300 mt-2">No skills added yet.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function SkillEditChip({ initial, onSave, onCancel }) {
  const [name, setName]   = useState(initial.name)
  const [level, setLevel] = useState(initial.level)
  return (
    <div className="flex items-center gap-1.5 px-2 py-1 rounded-full border-2 border-sage-400 bg-sage-50">
      <input
        autoFocus
        value={name}
        onChange={e => setName(e.target.value)}
        className="text-xs bg-transparent outline-none w-24 text-moss-700"
      />
      <select
        value={level}
        onChange={e => setLevel(e.target.value)}
        className="text-[10px] bg-transparent outline-none text-moss-500 cursor-pointer"
      >
        {LEVELS.map(l => <option key={l}>{l}</option>)}
      </select>
      <button onClick={() => onSave({ ...initial, name, level })} className="text-sage-600 hover:text-sage-800"><Check size={12} /></button>
      <button onClick={onCancel} className="text-moss-400 hover:text-terracotta-500"><X size={12} /></button>
    </div>
  )
}

function SkillAddChip({ onSave, onCancel }) {
  const [name, setName]   = useState('')
  const [level, setLevel] = useState('Intermediate')
  return (
    <div className="flex items-center gap-1.5 px-2 py-1 rounded-full border-2 border-dashed border-sage-400 bg-sage-50">
      <input
        autoFocus
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Skill name"
        className="text-xs bg-transparent outline-none w-24 text-moss-700 placeholder-moss-300"
      />
      <select
        value={level}
        onChange={e => setLevel(e.target.value)}
        className="text-[10px] bg-transparent outline-none text-moss-500 cursor-pointer"
      >
        {LEVELS.map(l => <option key={l}>{l}</option>)}
      </select>
      <button
        onClick={() => { if (name.trim()) onSave({ name: name.trim(), level }) }}
        className="text-sage-600 hover:text-sage-800"
      >
        <Check size={12} />
      </button>
      <button onClick={onCancel} className="text-moss-400 hover:text-terracotta-500"><X size={12} /></button>
    </div>
  )
}
