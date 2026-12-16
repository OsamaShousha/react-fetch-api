import React, { useState } from 'react'

const Card27 = ({img, children}) => {
    const[count, setCount] = useState(0);

  return (
    <div
         className='card'
    >{img && <img 
        className='bild'
                     src={img}
    
                      />}{children}
                      
                      
                     <div className="counter">
                        

                        <button onClick={()=>setCount(count -1)}
                            disabled={count === 0}>-</button>
                            <span>{count}</span>
                        <button onClick={()=>setCount(count+1)}>+</button>
                        </div> 
                      </div>
  )
}

export default Card27