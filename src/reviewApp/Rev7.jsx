import React from 'react'
import { useState } from 'react'
const Rev7= () => {
    const[cart, setCart] = useState(
        [
            { id: 101, title: "Phone", price: 500, quantity: 1 },
            { id: 102, title: "Laptop", price: 1000, quantity: 2 },
            { id: 103, title: "Mouse", price: 50, quantity: 1 }
        ]);

        const increaseQty = (targetId)=>(
            setCart((prev)=>(
                prev.map((item)=>(
                    item.id === targetId ?
                  {...item, quantity: item.quantity +1} : item
                ))
            ))
        )

const decreasQty = (targetId)=>
{
   setCart(prev=>prev.map(item=>(
    item.quantity > 0 && targetId === item.id ? 
    {...item, quantity: item.quantity -1}: item
   )).filter(item=>(
    item.quantity > 0
   )))
}




  return (
    <div>
       <ol>
        {cart.map((item)=>(

            <li key={item.id}>{item.title}-{item.quantity}
        <button onClick={()=>increaseQty(item.id)}>+</button>
        <button onClick={()=>decreasQty(item.id)}>-</button>
        </li>
        
     ))}
       </ol>
    </div>
  )
}

export default Rev7
