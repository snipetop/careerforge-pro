import React from 'react'
import { useUserData } from '../context/AppContext'

// simple profile page showing user info and a logout button could be added
export default function Profile(){
  const { user } = useUserData()

  return (
    <div className="max-w-lg mx-auto px-6 py-16 text-white">
      <h1 className="text-3xl font-bold mb-6">Profile</h1>
      {user ? (
        <div>
          <p>Name: <strong>{user.name}</strong></p>
          {/* more profile info could go here */}
        </div>
      ) : (
        <p>No user logged in.</p>
      )}
    </div>
  )
}