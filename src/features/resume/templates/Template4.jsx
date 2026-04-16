import React from 'react'
import ResumeSections from '../ResumeSections'

// Dark theme template
export default function Template4({ data }) {
  const p = data.personal || {}
  return (
    <div className="bg-slate-800 text-white rounded-lg shadow w-full max-w-xl p-6">
      <h2 className="text-2xl font-bold">{p.name}</h2>
      <div className="text-sm mb-4">{p.title}</div>
      {p.about && <p className="text-sm">{p.about}</p>}
      <div className="mt-4"><ResumeSections data={data} /></div>
    </div>
  )
}
