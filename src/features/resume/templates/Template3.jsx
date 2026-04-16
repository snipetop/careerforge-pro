import React from 'react'
import ResumeSections from '../ResumeSections'

// Professional two-column layout
export default function Template3({ data }) {
  const p = data.personal || {}
  return (
    <div className="bg-white text-slate-900 rounded-lg shadow w-full max-w-xl p-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h2 className="text-xl font-bold">{p.name}</h2>
          <div className="text-sm">{p.title}</div>
        </div>
        <div>{p.about && <p className="text-sm">{p.about}</p>}</div>
      </div>
      <div className="mt-4"><ResumeSections data={data} /></div>
    </div>
  )
}
