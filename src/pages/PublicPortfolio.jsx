import React from 'react'
import { useParams } from 'react-router-dom'

// For demonstration, we read localStorage profile by username key
export default function PublicPortfolio(){
  const { username } = useParams()
  // attempt to load stored profile by username key
  const raw = localStorage.getItem(`cf_profile_${username}`)
  const data = raw ? JSON.parse(raw) : null

  if(!data) return <div className="p-12">No public profile found for '{username}'.</div>

  return (
    <div className="min-h-screen p-12 bg-gradient-to-b from-slate-900 to-slate-950 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/5 rounded-2xl p-8">
          <h1 className="text-4xl font-bold">{data.personal.name}</h1>
          <p className="mt-2 text-slate-300">{data.personal.title}</p>
          <div className="mt-6 text-slate-200">{data.personal.about}</div>
        </div>
      </div>
    </div>
  )
}
