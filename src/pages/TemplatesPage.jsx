import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserData } from '../context/AppContext'
import ResumeTemplateCard from '../features/resume/templates/ResumeTemplateCard'
import Template1 from '../features/resume/templates/Template1'
import Template2 from '../features/resume/templates/Template2'
import Template3 from '../features/resume/templates/Template3'
import Template4 from '../features/resume/templates/Template4'
import Template5 from '../features/resume/templates/Template5'
import Template6 from '../features/resume/templates/Template6'
import Template7 from '../features/resume/templates/Template7'
import Template8 from '../features/resume/templates/Template8'

// page showing a grid of selectable resume templates
export default function TemplatesPage() {
  const navigate = useNavigate()
  const { data, selectedTemplate, setSelectedTemplate } = useUserData()

  // list of template definitions
  const templates = [
    { id: 'template1', name: 'Modern Sidebar', Component: Template1 },
    { id: 'template2', name: 'Minimal Centered', Component: Template2 },
    { id: 'template3', name: 'Professional Two-Column', Component: Template3 },
    { id: 'template4', name: 'Dark Theme', Component: Template4 },
    { id: 'template5', name: 'Creative Header', Component: Template5 },
    { id: 'template6', name: 'Compact Style', Component: Template6 },
    { id: 'template7', name: 'Bold Name Top', Component: Template7 },
    { id: 'template8', name: 'Elegant Simple', Component: Template8 },
  ]

  function selectTemplate(id) {
    setSelectedTemplate(id)
    navigate('/dashboard')
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Resume Templates</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {templates.map(t => (
          <ResumeTemplateCard
            key={t.id}
            name={t.name}
            selected={selectedTemplate === t.id}
            onSelect={() => selectTemplate(t.id)}
          >
            {/* show a small version of the template using current data */}
            <div className="w-full h-40 overflow-hidden">
              <t.Component data={data} />
            </div>
          </ResumeTemplateCard>
        ))}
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
