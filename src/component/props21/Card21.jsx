import React from 'react'
import "./style21.css"

const Card21 = ({img, children}) => {

  return (
    <div className='card'>
            
        {img && (<img
                    className = "bilder"
                  src={img}
                  alt="product"


                
                 
                    />)}
        
        {children}
    </div>
  )
}

export default Card21