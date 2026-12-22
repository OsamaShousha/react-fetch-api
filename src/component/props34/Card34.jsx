import React, { useState } from 'react'

const Card34 = ({img, children}) => {
  const[count, setCount] = useState(0);
  return (
    <div
       className='card'
    >{img && (<img
                      alt="products"
                      src={img}
                      className='img'
    />)}{children}
    <div className='button'>

            <button onClick={()=>setCount(count +1)}>Increase</button>
    {count}
    <button onClick={()=>setCount(count-1) } disabled={count ===0}>Decrease</button>
    </div>

    
    </div>
  )
}

export default Card34