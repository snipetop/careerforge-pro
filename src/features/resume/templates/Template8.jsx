import React from 'react'
import ResumeSections from '../ResumeSections'

// Elegant simple layout
export default function Template8({ data }) {
  const p = data.personal || {}
  return (
    <div className="bg-white text-slate-900 rounded-lg shadow w-full max-w-xl p-8">
      <h2 className="text-xl font-semibold">{p.name}</h2>
      <div className="text-sm mb-4 italic">{p.title}</div>
      {p.about && <p className="text-sm">{p.about}</p>}
      <div className="mt-4"><ResumeSections data={data} /></div>
    </div>
  )
}
