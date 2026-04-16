import React from 'react'
import ResumeSections from '../ResumeSections'

// Minimal centered layout
export default function Template2({ data }) {
  const p = data.personal || {}
  return (
    <div className="bg-white text-slate-900 rounded-lg p-6 w-full max-w-lg mx-auto shadow">
      <h2 className="text-2xl font-bold text-center">{p.name}</h2>
      <div className="text-sm text-center mb-4">{p.title}</div>
      {p.about && <p className="text-center text-sm mb-4">{p.about}</p>}
      <ResumeSections data={data} />
    </div>
  )
}
