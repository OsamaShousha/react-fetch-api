import React, { useState } from 'react'

const Card36 = ({img, children}) => {
   const[count, setCount]= useState(0);
  return (
    <div
         className='card'
    >{img && (<img 
                     className='img'
                    src={img}
                    alt="product"
    />)}{children}


    <div className='twoButtons'>
 
 <button onClick={()=>setCount(count + 1)}><h1>+</h1></button>
 {count}
 <button onClick={()=>setCount(count - 1)} disabled={count ===0 }><h1>-</h1></button>
    </div>
    
    </div>
  )
}

export default Card36