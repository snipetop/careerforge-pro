import React, { useState } from 'react'
import GitHubImport from '../../components/GitHubImport'

export default function ProjectsForm({ data, setData, onImport }) {
  const [proj, setProj] = useState({ name: '', description: '', link: '' })

  const addProj = () => {
    if (!proj.name) return
    setData({ ...data, projects: [...(data.projects || []), proj] })
    setProj({ name: '', description: '', link: '' })
  }

  const removeProj = (idx) => {
    const arr = [...(data.projects || [])]
    arr.splice(idx, 1)
    setData({ ...data, projects: arr })
  }

  return (
    <div>
      <div className="space-y-2">
        <input
          placeholder="Title"
          value={proj.name}
          onChange={e => setProj(prev => ({ ...prev, name: e.target.value }))}
          className="w-full mt-2 px-3 py-2 rounded-md bg-slate-800 border border-slate-700"
        />
        <input
          placeholder="Description"
          value={proj.description}
          onChange={e => setProj(prev => ({ ...prev, description: e.target.value }))}
          className="w-full px-3 py-2 rounded-md bg-slate-800 border border-slate-700"
        />
        <input
          placeholder="Link (optional)"
          value={proj.link}
          onChange={e => setProj(prev => ({ ...prev, link: e.target.value }))}
          className="w-full px-3 py-2 rounded-md bg-slate-800 border border-slate-700"
        />
        <button
          onClick={addProj}
          className="px-3 py-2 bg-primary-600 rounded-md"
        >
          Add project
        </button>
      </div>

      <ul className="mt-3 space-y-2">
        {(data.projects || []).map((p, i) => (
          <li key={i} className="flex items-start justify-between bg-slate-800 p-2 rounded">
            <div className="flex-1">
              <div className="font-semibold">{p.name}</div>
              {p.description && <div className="text-xs text-slate-400">{p.description}</div>}
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener" className="text-primary-400 text-xs">
                  view
                </a>
              )}
            </div>
            <button
              onClick={() => removeProj(i)}
              className="text-red-400 hover:text-red-500 text-sm ml-2"
            >
              &times;
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-4">
        <GitHubImport onImport={onImport} />
      </div>
    </div>
  )
}