import React from 'react'
import { useState } from 'react'

const Card38 = ({img, children}) => {
  const[count, setCount] = useState(0);
  return (
    <div className='card'>{img && (<img
                       src={img}
                       alt="product"
                       className='img'
    
    />)}{children}
    

    <div className='btnC'>
        <button className='btn' onClick={()=>setCount(count + 1)}><span>+</span></button>
        <h2>{count}</h2>
        <button className='btn' onClick={()=>setCount(count - 1)} disabled={count===0}><span>-</span></button>
    </div>
    
    
    </div>
  )
}

export default Card38