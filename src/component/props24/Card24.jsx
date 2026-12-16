import React from 'react'

const Card24 = ({img, children}) => {
  return (
    <div
        className='card'
    >{img && (<img
                   className='bild'
    
                     src={img} />)}
                      
                      {children}</div>
  )
}

export default Card24