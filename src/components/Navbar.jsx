import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from './ui/Button'
import { useUserData } from '../context/AppContext'

export default function Navbar(){
  const { user, logout, isLoggedIn } = useUserData()
  const navigate = useNavigate()

  return (
    <div className="w-full py-4 px-4 lg:px-6 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-3">
        <div className="w-8 lg:w-10 h-8 lg:h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-sm lg:text-base">CF</div>
        <div className="text-white font-semibold text-sm lg:text-base">CareerForge Pro</div>
      </Link>
      <div className="flex items-center gap-2 lg:gap-3">
        {/* only show dashboard after login */}
        {isLoggedIn && (
          <Link to="/dashboard" className="text-sm text-gray-300">Dashboard</Link>
        )}

        {isLoggedIn ? (
          // after login, show profile & logout
          <>
            <Button onClick={()=>navigate('/dashboard')} className="text-sm lg:text-base">Profile</Button>
            <Button className="bg-red-500 hover:bg-red-600 text-sm lg:text-base" onClick={()=>{logout(); navigate('/')}}>Logout</Button>
          </>
        ) : (
          <Link to="/login">
            <Button className="text-sm lg:text-base">Login</Button>
          </Link>
        )}
      </div>
    </div>
  )
}
