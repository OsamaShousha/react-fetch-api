import React from 'react'

const Card14 = ({children, img}) => {
  return (
    <div
    style={{
        border:"2px solid red",
        width:"200px",
        padding:"10px",
        borderRadius:"10px"
    }}
    >
    

    {img && (<img
    src={img}
    alt="product"
    style={{
        hiegth:"100px",
        width:"100px",
        objectFit:"cover",
        borderRadius:"8px"
    }}
    />)}{children}
    
    </div>
  )
}

export default Card14