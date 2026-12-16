import React from 'react'

const Card20 = ({img, children}) => {
  return (
    <div>

   <div
         style={{
               border:"2px solid red",
               borderRadius:"10px",
               width:"200px",
              padding:"10px",
              

            

         }}
    >

        {img && (<img
                  src={img}
                  alt="product"

                  style={{
                      width:"100px",
                      height:"100px",
                      border:"1px solid green",
                      margin:"0  25%"
                  }}
                  />)}
        
        
        
        
        
        {children}</div>


    </div>
 
  )
}

export default Card20