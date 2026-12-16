import React from 'react'

const Card19 = ({img, children}) => {
  return (
    <div
        style={{
            border:"1px solid red",
            padding:"10px",
           
            width:"200px",
            gap:"30px",
            borderRadius:"30px"

        }}
    >



        {img && (<img
                   src={img}
                   alt="product"

                   style={{
                    width:"100px",
                    padding: "10px",
                    border:"1px solid green",
                    margin: "35px"
                  
                   }}
                   />)}
        {children}
    </div>
  )
}

export default Card19