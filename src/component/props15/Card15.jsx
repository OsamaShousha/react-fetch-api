import React from 'react'

const Card15 = ({img, children}) => {
  return (
    <div
    style={{
        border:"1px solid red",
        borderRadius:"10px",
        width:"200px",
        padding:"10px",
        
        
    }}
    >{img &&(<img
    src={img}
    alt="product"
    style={{
        hieght:"100px",
        width:"100px",
        objectFit:"cover",
        borderRadius:"8px"
    }}
    />)
    
    }{children}</div>
  )
}

export default Card15