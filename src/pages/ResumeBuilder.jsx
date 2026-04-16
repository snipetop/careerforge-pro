import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUserData } from '../context/AppContext'
import BuilderForm from '../features/builder/BuilderForm'
import ResumePreview from '../features/resume/ResumePreview'
import Sidebar from '../components/Sidebar'
import { exportToPDF } from '../utils/pdf'

export default function ResumeBuilder() {
  const { data, setData } = useUserData()
  const [activeSection, setActiveSection] = useState('Personal Info')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isExporting, setIsExporting] = useState(false)

  async function handleExport() {
    setIsExporting(true)
    const el = document.getElementById('resume-preview')
    if (!el) {
      alert('Nothing to export')
      setIsExporting(false)
      return
    }
    try {
      const opt = {
        margin: 0.5,
        filename: 'resume.pdf',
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
    setIsExporting(false)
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
    <motion.div
      className="flex flex-col lg:flex-row gap-6 p-4 lg:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Mobile toggle button */}
      <motion.button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden w-full mb-4 btn-gradient"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {sidebarOpen ? 'Hide Sections' : 'Show Sections'}
      </motion.button>

      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="w-full lg:w-1/5 overflow-y-auto"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Sidebar
              mode="builder"
              activeItem={activeSection}
              onSelect={setActiveSection}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar for desktop */}
      <div className="hidden lg:block w-full lg:w-1/5 overflow-y-auto">
        <Sidebar
          mode="builder"
          activeItem={activeSection}
          onSelect={setActiveSection}
        />
      </div>

      {/* Form Section */}
      <motion.div
        className="w-full lg:w-2/5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="glass">
          <div className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Resume Builder</p>
              <h2 className="mt-2 text-2xl lg:text-3xl font-bold text-white">
                Build your{' '}
                <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                  professional resume
                </span>
              </h2>
            </div>

            <div className="space-y-5">
              <BuilderForm
                activeSection={activeSection}
                data={data}
                setData={setData}
                onExport={handleExport}
                onImport={handleImport}
                isExporting={isExporting}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Preview Section */}
      <motion.div
        className="w-full lg:w-2/5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <div className="glass flex justify-center">
          <motion.div
            className="w-full rounded-2xl border border-slate-800/50 bg-slate-950/50 p-4 lg:p-6 shadow-2xl lg:max-w-[480px] overflow-auto"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Live Preview</p>
              <h3 className="mt-2 text-xl lg:text-2xl font-bold text-white">Resume Snapshot</h3>
            </div>
            <div id="resume-preview">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSection}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <ResumePreview data={data} />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}