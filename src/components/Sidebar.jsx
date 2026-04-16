import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

// list of dashboard pages
const pageItems = [
  { name: 'Resume Builder', path: '/dashboard/resume' },
  { name: 'Portfolio Builder', path: '/dashboard/portfolio' }
]

// list of form sections in the builder
const formSections = [
  'Personal Info',
  'Skills',
  'Education',
  'Experience',
  'Projects',
  'Social Links',
  'Theme',
  'Analytics'
]

export default function Sidebar({ activeItem, onSelect, mode = 'nav' }){
  const navigate = useNavigate()
  const location = useLocation()

  const items = mode === 'builder' ? formSections : pageItems
  const title = mode === 'builder' ? 'Builder Sections' : 'Dashboard Navigation'

  return (
    <aside className="glass w-full p-4 lg:p-6">
      <div className="space-y-4 lg:space-y-6">
        <div>
          <h2 className="text-lg lg:text-xl font-bold text-white">{title}</h2>
          <p className="text-sm lg:text-base text-slate-400 mt-2">
            {mode === 'builder' ? 'Switch sections' : 'Switch pages'}
          </p>
        </div>

        <div className="space-y-3">
          {items.map(item => {
            const selected = mode === 'nav'
              ? location.pathname === item.path || (item.path === '/dashboard/resume' && location.pathname === '/dashboard')
              : item === activeItem

            const buttonLabel = mode === 'nav' ? item.name : item

            return (
              <button
                key={mode === 'nav' ? item.path : item}
                onClick={() => {
                  if (mode === 'nav') {
                    navigate(item.path)
                  } else {
                    onSelect(item)
                  }
                }}
                className={
                  'sidebar-item w-full px-4 py-3 text-left text-sm lg:text-base font-medium ' +
                  (selected
                    ? 'active text-white'
                    : 'text-slate-300 hover:text-white')
                }
              >
                {buttonLabel}
              </button>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
