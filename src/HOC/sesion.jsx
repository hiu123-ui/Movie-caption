import React, { useEffect } from 'react'

const Section = ({children,title}) => {
   
  return (
    <div className='p-4 bg-amber-600 '>
        <h3 className='p-4 bg-amber-600 border'>{title}</h3>
        {children}
        </div>
  )
}

export default Section