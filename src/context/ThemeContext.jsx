import React, { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }){
  const [theme, setTheme] = useState(() => {
    try{ return localStorage.getItem('cf_theme') || 'gradient' }catch(e){return 'gradient'}
  })

  useEffect(()=>{
    localStorage.setItem('cf_theme', theme)
    // apply theme class to document
    const root = document.documentElement
    root.classList.remove('light-theme','dark-theme','gradient-theme')
    root.classList.add(`${theme}-theme`)
  },[theme])

  return (
    <ThemeContext.Provider value={{theme,setTheme}}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme(){
  return useContext(ThemeContext)
}
