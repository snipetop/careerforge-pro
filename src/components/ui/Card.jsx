import React from 'react'

export default function Card({children, className=''}){
  return (
    <div className={"glass rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 card-enter " + className}>
      {children}
    </div>
  )
}
