import React, { useState } from 'react'
import { useUserData } from '../context/AppContext'
import BuilderForm from '../features/builder/BuilderForm'
import PortfolioPreview from '../features/portfolio/PortfolioPreview'
import Sidebar from '../components/Sidebar'
import { exportToPDF } from '../utils/pdf'

export default function PortfolioBuilder() {
  const { data, setData } = useUserData()
  const [activeSection, setActiveSection] = useState('Personal Info')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  async function handleExport() {
    const el = document.getElementById('portfolio-preview')
    if (!el) {
      alert('Nothing to export')
      return
    }
    try {
      const opt = {
        margin: 0.5,
        filename: 'portfolio.pdf',
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
      }
      const html2pdf = (await import('html2pdf.js')).default
      await html2pdf().set(opt).from(el).save()
    } catch (e) {
      console.error('export error', e)
      alert('Failed to generate PDF')
    }
  }

  function handleImport(repos) {
    if (!repos) return
    const projects = repos.slice(0, 6).map(r => ({
      name: r.name || r.title || '',
      description: r.description || r.full_name || 'No description',
      link: r.link || r.html_url || ''
    }))
    setData({ ...data, projects })
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 lg:p-6">
      {/* Mobile toggle button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden w-full mb-4 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-500 px-4 py-2 text-white font-semibold"
      >
        {sidebarOpen ? 'Hide Sections' : 'Show Sections'}
      </button>

      {/* Sidebar */}
      <div className={`w-full lg:w-1/5 ${sidebarOpen ? 'block' : 'hidden'} lg:block overflow-y-auto`}>
        <Sidebar
          mode="builder"
          activeItem={activeSection}
          onSelect={setActiveSection}
        />
      </div>

      {/* Form Section */}
      <div className="w-full lg:w-2/5">
        <div className="rounded-2xl bg-[#111827] p-4 lg:p-6 shadow-xl">
          <div className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Portfolio Builder</p>
              <h2 className="mt-2 text-xl lg:text-2xl font-bold text-white">Create your portfolio</h2>
            </div>

            <div className="space-y-5">
              <BuilderForm
                activeSection={activeSection}
                data={data}
                setData={setData}
                onExport={handleExport}
                onImport={handleImport}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="w-full lg:w-2/5">
        <div className="rounded-2xl bg-[#111827] p-4 lg:p-6 shadow-xl flex justify-center">
          <div id="portfolio-preview" className="w-full rounded-2xl border border-slate-800 bg-slate-950 p-4 lg:p-6 shadow-2xl transition-transform duration-300 hover:scale-[1.01] lg:max-w-[480px] overflow-auto">
            <div className="mb-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Live Preview</p>
              <h3 className="mt-2 text-lg lg:text-xl font-bold text-white">Portfolio Snapshot</h3>
            </div>
            <PortfolioPreview data={data} />
          </div>
        </div>
      </div>
    </div>
  )
}