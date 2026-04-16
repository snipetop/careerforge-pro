import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import { useUserData } from '../context/AppContext'
import BuilderForm from '../features/builder/BuilderForm'
import PreviewTabs from '../components/PreviewTabs'
import { exportToPDF } from '../utils/pdf'

export default function Dashboard(){
  const {data,setData} = useUserData()
  // track which section of the builder is shown (default to Personal Info)
  const [activeSection, setActiveSection] = useState('Personal Info')
  // track which preview is visible
  const [previewMode, setPreviewMode] = useState('resume')

  // unified export handler for both preview modes
  async function handleExport(){
    const id = previewMode === 'resume' ? 'resume-preview' : 'portfolio-preview'
    const filename = previewMode === 'resume' ? 'resume.pdf' : 'portfolio.pdf'
    const el = document.getElementById(id)
    if(!el){
      alert('Nothing to export')
      return
    }
    // html2pdf options similar to earlier page
    try{
      const opt = {
        margin: 0.5,
        filename,
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
      }
      // lazy import to keep bundle small
      const html2pdf = (await import('html2pdf.js')).default
      await html2pdf().set(opt).from(el).save()
    }catch(e){
      console.error('export error', e)
      alert('Failed to generate PDF')
    }
  }

  function handleImport(repos){
    if(!repos) return
    const projects = repos.slice(0,6).map(r=>({
      name: r.name || r.title || '',
      description: r.description || r.full_name || 'No description',
      link: r.link || r.html_url || ''
    }))
    setData({...data, projects})
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* back to home link for convenience */}
      <button
        onClick={() => window.location.href='/'}
        className="text-sm text-primary-400 hover:underline mb-4"
      >
        &larr; Back to home
      </button>
      <div className="flex gap-6">
        <Sidebar 
          mode="builder"
          activeItem={activeSection} 
          onSelect={setActiveSection} 
        />
        <main className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* builder column */}
            <div>
              <div className="glass p-6 rounded-2xl">
                <h3 className="font-semibold text-lg">Builder</h3>
                <div className="mt-4">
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

            {/* preview column */}
            <div>
              <div className="glass rounded-2xl p-6">
                <h3 className="font-semibold">Live Preview</h3>
                <div className="mt-4">
                  <PreviewTabs data={data} mode={previewMode} onModeChange={setPreviewMode} />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
