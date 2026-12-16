import React, { useState } from 'react'

const Card28 = ({img, children}) => {
    const[count, setCount] = useState(0);
  return (
    <div
      className='card'
    >{img && <img
                className='bild'
                     src={img}
                     alt="product"
    
    
               />}{children}
               
               <button onClick={()=>setCount(count-1)}
                
                disabled={count === 0}
                
                ><h1>-</h1>
              
                
               
               </button>
                <h1> <span>{count}</span></h1>
               
               <button onClick={()=>setCount(count + 1)}><h1>+</h1></button>


               <button></button>
               
               <button></button>
               </div>
  )
}

export default Card28