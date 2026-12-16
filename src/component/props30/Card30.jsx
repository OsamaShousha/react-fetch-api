import React, { useState } from 'react'

const Card30 = ({img, children}) => {
   const[count, setCount] = useState(0);

  
  return (
    <div className='card'>
        {img && (<img
                     className='bild'
                     src={img}

    
    />)}{children}


    <button onClick={()=>setCount(count + 1)}>+</button>
    {count}
    <button onClick={()=>setCount(count -1)}
       disabled = {count === 0}>-</button>

       <div>
       
       </div>
    </div>
  )
}

export default Card30