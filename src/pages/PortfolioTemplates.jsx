import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserData } from '../context/AppContext'
import PortfolioTemplate1 from '../features/portfolio/templates/PortfolioTemplate1'
import PortfolioTemplate2 from '../features/portfolio/templates/PortfolioTemplate2'
import PortfolioTemplate3 from '../features/portfolio/templates/PortfolioTemplate3'
import PortfolioTemplate4 from '../features/portfolio/templates/PortfolioTemplate4'
import PortfolioTemplate5 from '../features/portfolio/templates/PortfolioTemplate5'
import PortfolioTemplate6 from '../features/portfolio/templates/PortfolioTemplate6'

// page showing a grid of selectable portfolio templates
export default function PortfolioTemplates() {
  const navigate = useNavigate()
  const { data, selectedPortfolioTemplate, setSelectedPortfolioTemplate } = useUserData()

  // list of template definitions
  const templates = [
    { id: 'portfolioTemplate1', name: 'Modern Grid', Component: PortfolioTemplate1 },
    { id: 'portfolioTemplate2', name: 'Minimal Cards', Component: PortfolioTemplate2 },
    { id: 'portfolioTemplate3', name: 'Dark Theme', Component: PortfolioTemplate3 },
    { id: 'portfolioTemplate4', name: 'Creative Layout', Component: PortfolioTemplate4 },
    { id: 'portfolioTemplate5', name: 'Professional', Component: PortfolioTemplate5 },
    { id: 'portfolioTemplate6', name: 'Simple Style', Component: PortfolioTemplate6 },
  ]

  function selectTemplate(id) {
    setSelectedPortfolioTemplate(id)
    navigate('/dashboard/portfolio')
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Portfolio Templates</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {templates.map(t => (
          <div
            key={t.id}
            className={`cursor-pointer border-2 rounded-lg p-4 transition-all ${
              selectedPortfolioTemplate === t.id
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-primary-300'
            }`}
            onClick={() => selectTemplate(t.id)}
          >
            <h3 className="font-semibold mb-2">{t.name}</h3>
            {/* show a small version of the template using current data */}
            <div className="w-full h-40 overflow-hidden border rounded">
              <t.Component data={data} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}