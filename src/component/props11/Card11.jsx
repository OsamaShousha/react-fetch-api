import React from 'react'

const Card11 = ({children, img}) => {
  return (
    <div
    style={{border:"1px solid red",
        margin: "10px",
        padding: "10px",
        borderRadius:"10px",
        width:"200px"
    }}>
        {img && (<img
        src={img}
        alt="product"
        style={{width: "100px",
            height:"150px",
            objectFit:"cover",
            borderRadius:"8px"
        }}
        />)}
        {children}
  </div>
  )
}

export default Card11