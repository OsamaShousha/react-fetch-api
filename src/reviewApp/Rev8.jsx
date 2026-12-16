import React from 'react'
import { useState } from 'react'

const Rev8 = () => {
    const[cart, setCart] = useState(
        [
             { id: 101, title: "Phone", price: 500, quantity: 1 },
            { id: 102, title: "Laptop", price: 1000, quantity: 2 },
            { id: 103, title: "Mouse", price: 50, quantity: 1 }
        ]
    );

    const decreasing = (targetId)=>{
        setCart(prev=>prev.map(item=>
                
                    item.id === targetId && item.quantity > 0 ?
                    {...item, quantity : item.quantity - 1} : item

                ).filter(item=>
                    item.quantity > 0
                ));
        
    }

        const adding = (targetId)=>{
           setCart(prev =>prev.map(item=>
                item.id === targetId ?
                {...item, quantity : item.quantity + 1}: item
            ))};
        

  return (
    <div>
        <ol>
            {cart.map(item=>(
                <li key={item.id}>{item.title } - {item.quantity}
                <button onClick={()=>adding(item.id)}>++</button>
                <button onClick={()=>decreasing(item.id)}>--</button>

                </li>
            ))}
        </ol>
    </div>
  )
}

export default Rev8