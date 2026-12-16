import React, { useState } from 'react'

const Card32 = ({img, children}) => {
  const[count, setCount] = useState(0);
  return (
    <div
        className='card'
    
    
    >{img && <img
                      className='img'
                      src={img}
                      alt="product"
    />}{children}
    
    <button onClick={()=>{setCount(count + 1)}
      
    } >+</button>
    {count}
    <button onClick={()=>{setCount(count-1)}}
        disabled={count === 0}
        >-</button>
    </div>
  )
}

export default Card32