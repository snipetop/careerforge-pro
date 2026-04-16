import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import { exportToPDF } from '../utils/pdf'

export default function SharingPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [link, setLink] = useState('')

  function generate(){
    if(username.trim()){
      const l = `https://yourapp.com/u/${username.trim()}`
      setLink(l)
    }
  }
  function copy(){
    if(link){
      navigator.clipboard.writeText(link)
      alert('Link copied to clipboard')
    }
  }
  function downloadResume(){
    const el = document.getElementById('resume-root')
    if(el) exportToPDF(el)
    else alert('No resume to export here; go to dashboard')
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold">One-Click Sharing</h1>
      <p className="text-slate-400">Generate a public link and share your profile.</p>

      <div className="space-y-4">
        <label className="block text-sm font-medium">Username</label>
        <input
          value={username}
          onChange={e=>setUsername(e.target.value)}
          className="w-full px-3 py-2 rounded bg-slate-800 border border-slate-700 text-white"
          placeholder="yourusername"
        />
        <Button onClick={generate}>Generate Link</Button>
      </div>

      {link && (
        <div className="space-y-4">
          <div className="bg-slate-800 p-4 rounded flex items-center justify-between">
            <span className="text-white break-all">{link}</span>
            <Button onClick={copy}>Copy</Button>
          </div>
          <div>
            <h3 className="font-medium mb-2">QR Code</h3>
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(link)}`}
              alt="QR code"
            />
          </div>
        </div>
      )}

      <div className="space-y-4">
        <Button onClick={downloadResume}>Download Resume PDF</Button>
      </div>

      <div className="space-y-2">
        <h3 className="font-medium">Share Via</h3>
        <div className="flex gap-2">
          <button className="px-3 py-2 bg-blue-600 text-white rounded">LinkedIn</button>
          <button className="px-3 py-2 bg-green-500 text-white rounded">WhatsApp</button>
          <button className="px-3 py-2 bg-red-500 text-white rounded">Email</button>
        </div>
      </div>

      <button
        onClick={() => navigate('/')}
        className="mt-6 px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700"
      >
        Back to Home
      </button>
    </div>
  )
}
