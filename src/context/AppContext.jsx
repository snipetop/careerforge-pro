import React, { createContext, useContext, useEffect, useState } from 'react'

// renamed for clarity – this holds the user’s resume/portfolio data + auth helpers
const UserDataContext = createContext()

// initial structure with all pieces the builder will manipulate
const defaultData = {
  personal: { name: 'Your Name', title: 'Product Designer', about: '', username: '' },
  skills: [],
  education: [],        // could hold {school, degree, year}
  experience: [],       // could hold {company, role, duration, description}
  projects: [],         // {name, description, link}
  socialLinks: [],      // array of {name, url}
}

export function UserDataProvider({ children }){
  // resume/portfolio data
  const [data, setData] = useState(()=>{
    try{ return JSON.parse(localStorage.getItem('cf_data')) || defaultData }catch(e){return defaultData}
  })

  // which resume template is currently chosen (affects preview output)
  const [selectedTemplate, setSelectedTemplate] = useState(()=>{
    try {
      return localStorage.getItem('cf_selected_template') || 'template1'
    } catch {
      return 'template1'
    }
  })

  // which portfolio template is chosen
  const [selectedPortfolioTemplate, setSelectedPortfolioTemplate] = useState(()=>{
    try {
      return localStorage.getItem('cf_selected_portfolio') || 'portfolio1'
    } catch {
      return 'portfolio1'
    }
  })

  // basic user/auth state
  const [user, setUser] = useState(()=>{
    try{
      return JSON.parse(localStorage.getItem('cf_user')) || null
    }catch(e){
      return null
    }
  })

  // persist data and user in localStorage
  useEffect(()=>{
    // persist cleaned copy to avoid circular structures
    localStorage.setItem('cf_data', JSON.stringify(data))
    // if user has chosen a username, also snapshot profile under that key
    if(data.personal?.username){
      localStorage.setItem(`cf_profile_${data.personal.username}`, JSON.stringify(data))
    }
  },[data])

  // persist chosen resume template
  useEffect(() => {
    localStorage.setItem('cf_selected_template', selectedTemplate)
  }, [selectedTemplate])

  // persist chosen portfolio template
  useEffect(() => {
    localStorage.setItem('cf_selected_portfolio', selectedPortfolioTemplate)
  }, [selectedPortfolioTemplate])

  useEffect(()=>{
    if(user) {
      localStorage.setItem('cf_user', JSON.stringify(user))
    } else {
      localStorage.removeItem('cf_user')
    }
  },[user])

  // simple auth helpers
  function login(username){
    // in real app hit API
    const u = {name: username || 'Demo User'}
    setUser(u)
  }

  function logout(){
    setUser(null)
  }

  // derived boolean for convenience (also matches spec)
  const isLoggedIn = !!user

  return (
    <UserDataContext.Provider value={{
      data,
      setData,
      user,
      login,
      logout,
      isLoggedIn,
      selectedTemplate,
      setSelectedTemplate,
      selectedPortfolioTemplate,
      setSelectedPortfolioTemplate
    }}>
      {children}
    </UserDataContext.Provider>
  )
}

export function useUserData(){
  return useContext(UserDataContext)
}
