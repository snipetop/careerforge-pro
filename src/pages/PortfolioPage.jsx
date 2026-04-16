import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserData } from '../context/AppContext'
import PortfolioPreview from '../features/portfolio/PortfolioPreview'
import html2pdf from 'html2pdf.js'

// page that lets user preview and manage their public portfolio
export default function PortfolioPage() {
  const navigate = useNavigate()
  const { data, selectedPortfolioTemplate, setSelectedPortfolioTemplate } = useUserData()

  // theme switch state
  const [theme, setTheme] = useState('light')
  // layout switch state
  const [layout, setLayout] = useState('minimal')
  // computed public link
  const username = data.personal?.username || ''
  const publicLink = username ? `https://yourapp.com/u/${username}` : ''

  // copy link helper
  function copyLink(){
    if(publicLink){
      navigator.clipboard.writeText(publicLink)
      alert('Link copied to clipboard')
    }
  }

  // Save theme/layout to localStorage so it persists between visits
  useEffect(()=>{
    localStorage.setItem('pf_theme', theme)
    localStorage.setItem('pf_layout', layout)
  },[theme,layout])

  useEffect(()=>{
    const t = localStorage.getItem('pf_theme')
    const l = localStorage.getItem('pf_layout')
    if(t) setTheme(t)
    if(l) setLayout(l)
  },[])

  // wrapper classes for preview based on selections
  const themeClass =
    theme === 'dark' ? 'bg-slate-900 text-white' :
    theme === 'gradient' ? 'bg-gradient-to-r from-primary-500 to-primary-700 text-white' :
    'bg-white text-slate-900'

  const layoutClass =
    layout === 'minimal' ? 'max-w-md mx-auto' :
    layout === 'modern' ? 'max-w-xl mx-auto' :
    layout === 'sidebar' ? 'flex justify-center' :
    layout === 'card' ? 'max-w-lg mx-auto' : ''

  // downloading state for PDF
  const [downloading, setDownloading] = useState(false)

  // function to trigger html2pdf download
  const downloadPortfolioPDF = async () => {
    const element = document.getElementById('portfolio-preview')
    if(!element) return
    setDownloading(true)
    const opt = {
      margin: 0.5,
      filename: 'portfolio.pdf',
      image: { type: 'jpeg', quality: 1 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
    }
    try{
      await html2pdf().set(opt).from(element).save()
    }catch(e){
      console.error('PDF error', e)
    }
    setDownloading(false)
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold">Portfolio Builder</h1>

      {/* template selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['portfolio1','portfolio2','portfolio3','portfolio4','portfolio5','portfolio6'].map(id=> (
          <button
            key={id}
            onClick={()=>setSelectedPortfolioTemplate(id)}
            className={`px-3 py-1 rounded ${selectedPortfolioTemplate===id ? 'bg-primary-600 text-white' : 'bg-slate-700 text-slate-300'}`}
          >
            {id.replace('portfolio','Template ')}
          </button>
        ))}
      </div>

      {/* controls */}
      <div className="flex flex-wrap gap-4">
        <div>
          <label className="block text-sm font-medium">Theme</label>
          <select
            value={theme}
            onChange={e=>setTheme(e.target.value)}
            className="mt-1 rounded border bg-slate-800 text-white px-3 py-2"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="gradient">Gradient</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Layout</label>
          <select
            value={layout}
            onChange={e=>setLayout(e.target.value)}
            className="mt-1 rounded border bg-slate-800 text-white px-3 py-2"
          >
            <option value="minimal">Minimal</option>
            <option value="modern">Modern</option>
            <option value="sidebar">Sidebar</option>
            <option value="card">Card</option>
          </select>
        </div>
        <div className="flex items-end">
          <button
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700"
          >
            Edit Portfolio
          </button>
        </div>
      </div>

      {/* preview area */}
      {/* preview wrapper used for PDF export */}
      <div id="portfolio-preview" className={`${themeClass} p-6 rounded-lg ${layoutClass}`}>
        <PortfolioPreview data={data} />
      </div>

      {/* download button */}
      <div>
        <button
          onClick={downloadPortfolioPDF}
          className="mt-4 px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700"
          disabled={downloading}
        >
          {downloading ? 'Generating PDF...' : 'Download Portfolio PDF'}
        </button>
      </div>

      {/* public link generator */}
      {publicLink && (
        <div className="bg-slate-800 p-4 rounded-lg flex items-center justify-between">
          <span className="text-white">{publicLink}</span>
          <button
            onClick={copyLink}
            className="px-3 py-1 bg-primary-600 text-white rounded hover:bg-primary-700"
          >
            Copy Link
          </button>
        </div>
      )}
    </div>
  )
}
