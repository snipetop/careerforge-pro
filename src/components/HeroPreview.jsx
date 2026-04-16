import React, { useState } from 'react'
import { motion } from 'framer-motion'
import ResumePreview from '../features/resume/ResumePreview'
import PortfolioPreview from '../features/portfolio/PortfolioPreview'

// Dummy data used on the landing page preview
const dummyData = {
  personal: {
    name: 'Jane Doe',
    title: 'Frontend Engineer',
    about: 'Passionate about crafting beautiful user interfaces and experiences.',
  },
  skills: ['React', 'Tailwind CSS', 'Framer Motion'],
  projects: [
    { name: 'Project Alpha', description: 'A modern web application' },
    { name: 'Portfolio Site', description: 'Personal showcase' },
  ],
}

export default function HeroPreview(){
  const [active, setActive] = useState('resume')

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 }}
    >
      <div className="glass rounded-2xl p-6 max-w-sm mx-auto hover:scale-[1.02] transition-transform">
        {/* tab switcher */}
        <div className="flex space-x-4 mb-4">
          <button
            onClick={() => setActive('resume')}
            className={
              active === 'resume'
                ? 'text-white font-semibold'
                : 'text-slate-400 hover:text-white transition-colors'
            }
          >
            Resume Preview
          </button>
          <button
            onClick={() => setActive('portfolio')}
            className={
              active === 'portfolio'
                ? 'text-white font-semibold'
                : 'text-slate-400 hover:text-white transition-colors'
            }
          >
            Portfolio Preview
          </button>
        </div>

        {/* content area */}
        {active === 'resume' ? (
          <ResumePreview data={dummyData} />
        ) : (
          <PortfolioPreview data={dummyData} />
        )}
      </div>
    </motion.div>
  )
}
