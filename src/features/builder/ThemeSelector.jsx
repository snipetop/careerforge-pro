import React from 'react'
import { useTheme } from '../../context/ThemeContext'

export default function ThemeSelector(){
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex gap-2">
      <button
        className={theme === 'light' ? 'underline' : ''}
        onClick={() => setTheme('light')}
      >
        Light
      </button>
      <button
        className={theme === 'dark' ? 'underline' : ''}
        onClick={() => setTheme('dark')}
      >
        Dark
      </button>
      <button
        className={theme === 'gradient' ? 'underline' : ''}
        onClick={() => setTheme('gradient')}
      >
        Gradient
      </button>
    </div>
  )
}