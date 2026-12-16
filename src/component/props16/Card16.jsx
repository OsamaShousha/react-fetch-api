import React from 'react'

const Card16 = ({img, children}) => {
  return (
    <div
    style={{
        border:"1px solid red",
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
            padding:"15px",
            // objectFit:"cover",
             borderRadius:"8px"
        }}
        />)}{children}
    </div>
  )
}

export default Card16