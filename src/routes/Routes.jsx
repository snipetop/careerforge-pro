import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

// Import all pages
import Landing from '../pages/Landing'
import DashboardLayout from '../pages/DashboardLayout'
import ResumeBuilder from '../pages/ResumeBuilder'
import PortfolioBuilder from '../pages/PortfolioBuilder'
import Login from '../pages/Login'
import Profile from '../pages/Profile'
import PublicPortfolio from '../pages/PublicPortfolio'
import TemplatesPage from '../pages/TemplatesPage'
import PortfolioTemplates from '../pages/PortfolioTemplates'
import PortfolioPage from '../pages/PortfolioPage'
import SharingPage from '../pages/SharingPage'
import AboutProject from '../pages/AboutProject'

// Import context for authentication
import { useUserData } from '../context/AppContext'

/**
 * RequireAuth Component
 * 
 * Protects routes that require user authentication.
 * If user is not logged in, redirects to home page (/).
 * 
 * Usage: Wrap any component with RequireAuth to require login
 */
function RequireAuth({ children }) {
  const { isLoggedIn } = useUserData()
  
  if (!isLoggedIn) {
    return <Navigate to="/" replace />
  }
  
  return children
}

/**
 * AppRoutes Component
 * 
 * Central place for all application routes.
 * Manages all page navigation and protected routes.
 * 
 * Routes:
 * - / (Landing): Home page - public
 * - /dashboard: Main dashboard - protected
 *   - /dashboard/resume: Resume builder
 *   - /dashboard/portfolio: Portfolio builder
 * - /templates: Templates showcase - public
 * - /templates/portfolio: Portfolio templates - public
 * - /portfolio: User portfolio - public
 * - /sharing: Sharing page - public
 * - /about-project: About page - public
 * - /login: Login page - public
 * - /profile: User profile - protected
 * - /u/:username: Public user portfolio - public
 */
function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Landing />} />
      
      {/* Dashboard Routes (Protected) */}
      <Route
        path="/dashboard"
        element={
          <RequireAuth>
            <DashboardLayout />
          </RequireAuth>
        }
      >
        {/* Nested dashboard routes */}
        <Route index element={<ResumeBuilder />} />
        <Route path="resume" element={<ResumeBuilder />} />
        <Route path="portfolio" element={<PortfolioBuilder />} />
      </Route>

      {/* Templates Routes */}
      <Route path="/templates" element={<TemplatesPage />} />
      <Route path="/templates/portfolio" element={<PortfolioTemplates />} />

      {/* Portfolio Routes */}
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/u/:username" element={<PublicPortfolio />} />

      {/* Other Routes */}
      <Route path="/sharing" element={<SharingPage />} />
      <Route path="/about-project" element={<AboutProject />} />
      <Route path="/login" element={<Login />} />
      
      {/* Profile Route (Protected) */}
      <Route
        path="/profile"
        element={
          <RequireAuth>
            <Profile />
          </RequireAuth>
        }
      />
    </Routes>
  )
}

export default AppRoutes
