import React from 'react'
import { useState } from 'react';

const Card31 = ({img, children}) => {
    const[count, setCount] = useState(0);
  return (
    <div className='card'>
        {img && (<img
                      className='img'
                       src={img}
        
        />)}{children}

        <button onClick={()=>(setCount(count+1))}>Add</button>
        {count}
        <button onClick={()=>setCount(count-1)}disabled={count===0}>Remove</button>
    </div>
  )
}

export default Card31