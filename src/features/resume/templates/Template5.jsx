import React from 'react'
import ResumeSections from '../ResumeSections'

// Creative header style
export default function Template5({ data }) {
  const p = data.personal || {}
  return (
    <div className="bg-white text-slate-900 rounded-lg shadow w-full max-w-xl">
      <header className="bg-primary-500 text-white p-4">
        <h1 className="text-2xl font-bold">{p.name}</h1>
        <div className="text-sm">{p.title}</div>
      </header>
      <div className="p-4">
        {p.about && <p className="text-sm">{p.about}</p>}
        <ResumeSections data={data} />
      </div>
    </div>
  )
}
