import React from 'react'
import ResumeSections from '../ResumeSections'

// Bold name top layout
export default function Template7({ data }) {
  const p = data.personal || {}
  return (
    <div className="bg-white text-slate-900 rounded-lg shadow w-full max-w-xl p-6">
      <h1 className="text-3xl font-bold mb-2">{p.name}</h1>
      <div className="text-sm mb-4">{p.title}</div>
      {p.about && <p className="text-sm">{p.about}</p>}
      <div className="mt-4"><ResumeSections data={data} /></div>
    </div>
  )
}
