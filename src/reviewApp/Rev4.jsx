
import React from 'react'
import { useState } from 'react'
const Rev4 = () => {

    const[cart, setCart] = useState(
        [
              { id: 101, title: "Phone", price: 500, quantity: 1 },
              { id: 102, title: "Laptop", price: 1000, quantity: 2 },
              { id: 103, title: "Mouse", price: 50, quantity: 1 }
        ]);

      const addLaptop = ()=>{
     setCart(prev=>
        prev.map(item=>
          item.id===102? {...item, 
            quantity: item.quantity + 1
          }: item
        )
     )};
       
            
        
  return (
    <div>
<button onClick={addLaptop}>+</button>

{cart.map((item)=>(
    <ol>
        <li>
            {item.title}
        </li>
        <h2>{item.title} <strong>{item.quantity}</strong></h2>
    </ol>
))}

    </div>
  )
}

export default Rev4