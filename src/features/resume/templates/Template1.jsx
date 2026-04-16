import React from 'react'
import ResumeSections from '../ResumeSections'

// Modern left-sidebar layout
export default function Template1({ data }) {
  const p = data.personal || {}
  return (
    <div className="flex bg-white text-slate-900 rounded-lg overflow-hidden shadow w-full max-w-xl">
      <aside className="w-1/3 bg-primary-600 text-white p-6">
        <h2 className="text-xl font-bold">{p.name}</h2>
        <div className="text-sm">{p.title}</div>
      </aside>
      <main className="p-6 flex-1">
        {p.about && <p className="mb-4 text-sm">{p.about}</p>}
        {/* other sections */}
        <ResumeSections data={data} />
      </main>
    </div>
  )
}
