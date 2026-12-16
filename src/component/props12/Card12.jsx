import React from 'react'

const Card12 = ({children, img}) => {
  return (
    <div style={{
        border:"1px solid red",
        width:"200px",
        padding:"10px",
       
        borderRadius:"10px"
    }}
    >
        {img && (<img
              src={img}
              alt="product"
              style={{
                height:"100px",
                width:"100%",
                objectFit:"cover",
                borderRadius:"8px"
              }}/>)}
        {children}
    </div>
  )
}

export default Card12