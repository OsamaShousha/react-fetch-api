import React from 'react'

const Card18 = ({img, children}) => {
  return (
    <div
    style={{
        border:"1px solid red",
        borderRadius:"8px",
        padding:"10px",
        width:"200px"
    }}
    
    >{img && (<img 
                     src={img}
                     alt = "product"

                     style={{
                        width:"100px",
                        height:"100px",
                        border:"1px solid green",
                        padding:"10px",
                        transition:"ease-in"
                     }}
    />)
    } 
    {children}</div>
  )
}

export default Card18