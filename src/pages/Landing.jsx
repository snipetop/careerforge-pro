import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import { motion } from 'framer-motion'
import HeroPreview from '../components/HeroPreview'
import { useUserData } from '../context/AppContext'

export default function Landing(){
  const navigate = useNavigate()
  const { isLoggedIn } = useUserData()
  const [alertMessage, setAlertMessage] = useState('')

  // previous scroll behaviour removed; now navigate to about page
  function handleLearnMore(){
    navigate('/about-project')
  }

  function handleGetStarted(){
    if(!isLoggedIn){
      setAlertMessage('Please login first')
      setTimeout(()=>setAlertMessage(''), 3000)
      return
    }
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Floating shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-shape absolute top-20 left-10 w-16 h-16 bg-purple-500/10 rounded-full blur-xl"></div>
        <div className="floating-shape absolute top-40 right-20 w-12 h-12 bg-indigo-500/10 rounded-full blur-lg" style={{ animationDelay: '2s' }}></div>
        <div className="floating-shape absolute bottom-32 left-1/4 w-20 h-20 bg-pink-500/10 rounded-full blur-xl" style={{ animationDelay: '4s' }}></div>
        <div className="floating-shape absolute bottom-20 right-10 w-14 h-14 bg-blue-500/10 rounded-full blur-lg" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 lg:px-6 py-8 lg:py-16">
        {/* notification bar at top */}
        {alertMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-4 py-2 rounded-lg text-sm lg:text-base z-50"
          >
            {alertMessage}
          </motion.div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h1 className="text-slate-100 text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Build Your Resume & Portfolio in{' '}
              <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                One Click
              </span>
            </h1>
            <p className="text-slate-300 text-lg lg:text-xl mb-8">
              CareerForge Pro lets you write your resume once and output a beautiful PDF, a hosted portfolio, and a shareable public link.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={handleGetStarted} className="text-lg px-8 py-4">
                Get Started
              </Button>
              <button
                onClick={handleLearnMore}
                className="text-slate-300 hover:text-white text-lg underline transition-colors duration-300"
              >
                Learn more
              </button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <HeroPreview />
          </motion.div>
        </div>

        {/* features section */}
        <motion.section
          id="features"
          className="mt-16 lg:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <motion.div
            className="glass p-6 lg:p-8 cursor-pointer group"
            onClick={() => navigate('/templates')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <h4 className="font-bold text-lg lg:text-xl text-white mb-3 group-hover:text-purple-300 transition-colors">
              Resume Templates
            </h4>
            <p className="text-slate-300 text-sm lg:text-base">
              Multiple clean templates with PDF export.
            </p>
          </motion.div>
          <motion.div
            className="glass p-6 lg:p-8 cursor-pointer group"
            onClick={() => navigate('/portfolio')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <h4 className="font-bold text-lg lg:text-xl text-white mb-3 group-hover:text-indigo-300 transition-colors">
              Portfolio Sites
            </h4>
            <p className="text-slate-300 text-sm lg:text-base">
              Instant personal site with projects and contact.
            </p>
          </motion.div>
          <motion.div
            className="glass p-6 lg:p-8 cursor-pointer group"
            onClick={() => navigate('/sharing')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <h4 className="font-bold text-lg lg:text-xl text-white mb-3 group-hover:text-pink-300 transition-colors">
              One-click Sharing
            </h4>
            <p className="text-slate-300 text-sm lg:text-base">
              Generate a /u/username link to share publicly.
            </p>
          </motion.div>
        </motion.section>
      </div>
    </div>
  )
}
