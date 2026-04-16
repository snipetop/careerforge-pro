import React from 'react'

export default function Input({label, className='', ...props}){
  return (
    <label className="block text-sm text-slate-300 mb-4">
      {label && <div className="text-sm font-medium mb-2">{label}</div>}
      <input
        className={"input-glass w-full px-4 py-3 text-white placeholder-slate-400 focus:outline-none " + className}
        {...props}
      />
    </label>
  )
}
