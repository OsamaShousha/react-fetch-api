import React from 'react'
import { useState } from 'react'

const Rev6 = () => {
    const[cart, setCart] = useState(
        [
             { id: 101, title: "Phone", price: 500, quantity: 1 },
              { id: 102, title: "Laptop", price: 1000, quantity: 2 },
              { id: 103, title: "Mouse", price: 50, quantity: 1 }
        ]
    );

    const addItem = ()=>{
        setCart(prev=>
            prev.map(item=>
                item.id===102 ?
                {...item,quantity: item.quantity + 1} : item
            )
        )
    }
  return (
    <div>
        <button onClick={addItem}><h1>+</h1></button>

        <ol>
            {cart.map((item)=>{
                return <li>
                    <strong>{item.title} = {item.quantity}</strong>
                </li>
            })}
        </ol>
    </div>
  )
}

export default Rev6