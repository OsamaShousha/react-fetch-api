import React from 'react'
import { useState } from 'react';
const Rev1 = () => {
    const[products, setProducts]= useState(
        [
  { id: 1, name: "Keyboard", price: 50, inStock: true },
  { id: 2, name: "Mouse", price: 25, inStock: false },
  { id: 3, name: "Monitor", price: 200, inStock: true }
        ]
    );

    function addProduct()
    {
        const product = { id: Date.now(), name: "Headphones", price: 80, inStock: true };
        setProducts((prev)=>{
           return [...prev, product];
        })
    }
  return (
    <div style={{padding:"20px"}}>
        <h1>REvIEW USEState({products.length}products)</h1>
       <button onClick={addProduct}>
         <h1>+</h1>
        </button>
        <ol>
            {products.map((item)=>(
                <li style={{ margin: "8px 0" }}
                key={item.id}><strong>{item.name}- ${item.price} | { " "}</strong>

                <span>{item.inStock} ?"✅ In Stock" :"❌ Out of Stock" </span>
                

              
                </li>

              
            ))}
        </ol>
    </div>
  )
}

export default Rev1