import React, { useState } from 'react'
import { motion } from 'framer-motion'
import ResumePreview from '../features/resume/ResumePreview'
import PortfolioPreview from '../features/portfolio/PortfolioPreview'

export default function PreviewTabs({ data, mode = 'resume', onModeChange = () => {} }) {
  // mode and onModeChange are controlled by parent (Dashboard) to allow
  // the PDF export button to know current view

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex space-x-4 mb-4">
        <button
          onClick={() => onModeChange('resume')}
          className={
            mode === 'resume'
              ? 'text-white font-semibold'
              : 'text-slate-400 hover:text-white transition-colors'
          }
        >
          Resume Preview
        </button>
        <button
          onClick={() => onModeChange('portfolio')}
          className={
            mode === 'portfolio'
              ? 'text-white font-semibold'
              : 'text-slate-400 hover:text-white transition-colors'
          }
        >
          Portfolio Preview
        </button>
      </div>

      {mode === 'resume' ? (
        <div id="resume-preview">
          <ResumePreview data={data} />
        </div>
      ) : (
        <div id="portfolio-preview">
          <PortfolioPreview data={data} />
        </div>
      )}
    </motion.div>
  )
}
