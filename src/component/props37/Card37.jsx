import React from 'react'
import { useState } from 'react'
// import './style37.css';

const Card37 = ({img, children}) => {
  const[count, setCount] = useState(0);
  return (
    <div className='card' >{img && (<img
                       className='products'
                       src={img}
                       alt="product"
                    />)}{children}


          <div className="twoButtons">
             <button className = 'button' onClick={()=>setCount(count + 1)}>+</button>
            <span> {count}</span>
        <button className = 'button' onClick={()=>setCount(count -1)} disabled={count === 0}>-</button>
          </div>
       
    </div>
  )
}

export default Card37