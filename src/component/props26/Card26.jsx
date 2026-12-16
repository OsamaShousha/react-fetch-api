import React from 'react'

const Card26 = ({img, children}) => {
  return (
    <div
         className='card'
    >{img && (<img 
                      className='bild'
                      src={img} 
                      alt="product" 
                        />)
    }{children}</div>
  )
}

export default Card26