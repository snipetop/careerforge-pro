import React, { useState } from 'react'

export default function ExperienceForm({ data, setData }) {
  const [entry, setEntry] = useState({ company: '', role: '', duration: '', description: '' })

  const addEntry = () => {
    if (!entry.company) return
    setData({ ...data, experience: [...(data.experience || []), entry] })
    setEntry({ company: '', role: '', duration: '', description: '' })
  }

  const removeEntry = (idx) => {
    const arr = [...(data.experience || [])]
    arr.splice(idx, 1)
    setData({ ...data, experience: arr })
  }

  return (
    <div>
      <div className="space-y-2">
        <input
          placeholder="Company"
          value={entry.company}
          onChange={e => setEntry(prev => ({ ...prev, company: e.target.value }))}
          className="w-full mt-2 px-3 py-2 rounded-md bg-slate-800 border border-slate-700"
        />
        <input
          placeholder="Role"
          value={entry.role}
          onChange={e => setEntry(prev => ({ ...prev, role: e.target.value }))}
          className="w-full px-3 py-2 rounded-md bg-slate-800 border border-slate-700"
        />
        <input
          placeholder="Duration"
          value={entry.duration}
          onChange={e => setEntry(prev => ({ ...prev, duration: e.target.value }))}
          className="w-full px-3 py-2 rounded-md bg-slate-800 border border-slate-700"
        />
        <textarea
          placeholder="Description"
          value={entry.description}
          onChange={e => setEntry(prev => ({ ...prev, description: e.target.value }))}
          className="w-full px-3 py-2 rounded-md bg-slate-800 border border-slate-700"
          rows={3}
        />
        <button
          onClick={addEntry}
          className="px-3 py-2 bg-primary-600 rounded-md"
        >
          Add experience
        </button>
      </div>
      <ul className="mt-3 space-y-2">
        {(data.experience || []).map((e, i) => (
          <li key={i} className="flex items-start justify-between bg-slate-800 p-2 rounded">
            <div className="flex-1">
              <div className="font-semibold">{e.company} - {e.role}</div>
              <div className="text-xs text-slate-400">{e.duration}</div>
              {e.description && <div className="text-xs text-slate-400 mt-1">{e.description}</div>}
            </div>
            <button
              onClick={() => removeEntry(i)}
              className="text-red-400 hover:text-red-500 text-sm ml-2"
            >
              &times;
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}