import React from 'react'

// Card grid style
export default function PortfolioTemplate5({data}){
  const p = data.personal || {}
  return (
    <div className="bg-white text-slate-900 rounded-lg shadow p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h2 className="text-2xl font-bold">{p.name}</h2>
          <p className="text-sm">{p.title}</p>
        </div>
        <div>{p.about && <p>{p.about}</p>}</div>
      </div>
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
          <div className="grid grid-cols-1 gap-2">
            {data.projects.map((pr,i)=>(
              <div key={i} className="p-2 border rounded">
                <span className="font-semibold">{pr.name}</span>{' '}
                {pr.description && <span className="text-slate-600">- {pr.description}</span>}
              </div>
            ))}
          </div>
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