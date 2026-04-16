import React from 'react'
import Navbar from './components/Navbar'
import AppRoutes from './routes/Routes'

/**
 * Main App Component
 * 
 * Serves as the root component that wraps:
 * - Navigation bar (appears on all pages)
 * - Route management (delegated to AppRoutes component)
 * 
 * Note: BrowserRouter is already set up in main.jsx
 */
export default function App() {
  return (
    <div className="min-h-screen text-gray-100 bg-gradient-to-b from-slate-900 to-slate-950">
      {/* Navigation bar - visible on all pages */}
      <Navbar />
      
      {/* All routing logic is managed in AppRoutes component */}
      <AppRoutes />
    </div>
  )
}
