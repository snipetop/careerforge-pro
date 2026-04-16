import React from 'react'

export default function Button({children, className='', ...props}){
  return (
    <button
      className={"btn-gradient px-6 py-3 rounded-xl text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 ripple " + className}
      {...props}
    >
      {children}
    </button>
  )
}
