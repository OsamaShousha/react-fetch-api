import React, { useState } from 'react'

const Card35 = ({img, children}) => {
    const[count, setCount]= useState(0);
  return (
    <div className='card'>{img && (<img
                    className='img'
                      src={img}
                      alt="product"
    />)}{children}
    
    <button onClick={()=>setCount(count + 1)}>ADD</button>
    {count}
    <button onClick={()=>setCount(count - 1)} disabled={count ===0}>SUB</button>
    </div>
  )
}

export default Card35