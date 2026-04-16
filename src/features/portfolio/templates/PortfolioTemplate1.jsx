import React from 'react'

// Modern hero layout
export default function PortfolioTemplate1({data}){
  const p = data.personal || {}
  return (
    <div className="bg-white text-slate-900 rounded-lg shadow p-6">
      <h1 className="text-3xl font-bold">{p.name}</h1>
      <p className="text-sm text-slate-600 mb-4">{p.title}</p>
      {p.about && <p className="mb-4">{p.about}</p>}
      {/* rest similar to existing preview */}
      <PortfolioTemplateCommon data={data} />
    </div>
  )
}

function PortfolioTemplateCommon({data}){
  return (
    <>
      {data.skills && data.skills.length>0 && (
        <section className="mb-4">
          <h3 className="font-semibold">Skills</h3>
          <div className="flex flex-wrap gap-2 mt-2">
            {data.skills.map((s,i)=>(<span key={i} className="px-2 py-1 bg-slate-100 text-xs rounded">{s}</span>))}
          </div>
        </section>
      )}
      {data.projects && data.projects.length>0 && (
        <section className="mb-4">
          <h3 className="font-semibold">Projects</h3>
          <ul className="list-disc list-inside mt-2 text-sm">
            {data.projects.map((pr,i)=>(
              <li key={i} className="mb-1">
                <span className="font-semibold">{pr.name}</span>{' '}
                {pr.description && <span className="text-slate-600">- {pr.description}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
      {data.socialLinks && data.socialLinks.length>0 && (
        <section className="mt-4">
          <h3 className="font-semibold">Contact</h3>
          <div className="flex flex-wrap gap-3 mt-2 text-sm">
            {data.socialLinks.map((s,i)=>(<a key={i} href={s.url} target="_blank" rel="noopener" className="text-primary-600 capitalize">{s.name}</a>))}
          </div>
        </section>
      )}
    </>
  )
}