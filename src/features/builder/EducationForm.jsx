import React, { useState } from 'react'

export default function EducationForm({ data, setData }) {
  const [entry, setEntry] = useState({ school: '', degree: '', year: '' })

  const addEntry = () => {
    if (!entry.school) return
    setData({ ...data, education: [...(data.education || []), entry] })
    setEntry({ school: '', degree: '', year: '' })
  }

  const removeEntry = (idx) => {
    const arr = [...(data.education || [])]
    arr.splice(idx, 1)
    setData({ ...data, education: arr })
  }

  return (
    <div>
      <div className="space-y-2">
        <input
          placeholder="School or college"
          value={entry.school}
          onChange={e => setEntry(prev => ({ ...prev, school: e.target.value }))}
          className="w-full mt-2 px-3 py-2 rounded-md bg-slate-800 border border-slate-700"
        />
        <input
          placeholder="Degree"
          value={entry.degree}
          onChange={e => setEntry(prev => ({ ...prev, degree: e.target.value }))}
          className="w-full px-3 py-2 rounded-md bg-slate-800 border border-slate-700"
        />
        <input
          placeholder="Year"
          value={entry.year}
          onChange={e => setEntry(prev => ({ ...prev, year: e.target.value }))}
          className="w-full px-3 py-2 rounded-md bg-slate-800 border border-slate-700"
        />
        <button
          onClick={addEntry}
          className="px-3 py-2 bg-primary-600 rounded-md"
        >
          Add education
        </button>
      </div>
      <ul className="mt-3 space-y-2">
        {(data.education || []).map((e, i) => (
          <li key={i} className="flex items-start justify-between bg-slate-800 p-2 rounded">
            <div className="flex-1">
              <div className="font-semibold">{e.school}</div>
              <div className="text-xs text-slate-400">{e.degree} {e.year && `(${e.year})`}</div>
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