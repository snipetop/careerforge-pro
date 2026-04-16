import React from 'react'
import ResumeSections from '../ResumeSections'

// Compact resume style
export default function Template6({ data }) {
  const p = data.personal || {}
  return (
    <div className="bg-white text-slate-900 rounded-lg shadow w-full max-w-md p-4 text-sm">
      <h2 className="font-bold">{p.name}</h2>
      <div>{p.title}</div>
      {p.about && <p className="mt-2">{p.about}</p>}
      <div className="mt-4"><ResumeSections data={data} /></div>
    </div>
  )
}
