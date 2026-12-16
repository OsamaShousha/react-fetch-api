import React from 'react'
import { useState } from 'react'
const Rev9 = () => {
    const[products, setProducts]= useState(
        [ { id: 101, title: "Phone", price: 500, quantity: 1 }]
    );


    const addToCart = (product)=>
        {
           return    setProducts(prev=>{
               const exist = prev.find(item=>(
                    item.id === product.id));
                if(exist)
                    {
                      return  prev.map(item=>(
                            item.id === product.id ?
                            {...item, quantity: item.quantity +1}:item

                        ))
                    }else
                        {
                         return [...prev, {...product, quantity: 1}];
                        }
        })
        }


  return (
    <div>
        <h6>   User clicks "Add to Cart"</h6>
        <ol>
            {products.map(item=>(
            
                <li key={item.id}>{item.title}={item.quantity}
                <button onClick={()=>addToCart(item)}>+</button>
                </li>
            ))}
        </ol>
    </div>
  )
}

export default Rev9