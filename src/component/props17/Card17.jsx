import React from 'react'

const Card17 = ({img, children}) => {
  return (
    <div
    style={{
        border:"1px solid red",
        borderRadius:"10px",
        padding:"20px",

    }}
    >


        {img && (<img
                 src={img}
                 alt="product"

                 style={{
                  width:"100pz",
                  height:"10ppx",
                  padding:"10px",
                 // borderRadius:"8px"


                 }}
        
        />)}
        
        
        
        {children}
    </div>
  )
}

export default Card17