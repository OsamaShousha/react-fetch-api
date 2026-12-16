import React, { useState, useEffect } from 'react'

const Rev3 = () => {
    const[products, setProducts]=useState(()=>{
        const saved = localStorage.getItem("myStoreInventory");
        return (saved && saved !== "undefined")?
         JSON.parse(saved):
         [
               { id: 1, name: "Keyboard", price: 50, inStock: true },
               { id: 2, name: "Mouse", price: 25, inStock: false },
               { id: 3, name: "Monitor", price: 200, inStock: true }
         ];
     
});

const addItem = ()=>{
    const product = {id: Date.now(), name: "Headphones", 
    price: 80, 
    inStock: true }
   
   return setProducts((prev)=>{
        return [...prev, product]
    })
}

   
    
const total = products.reduce((total, item)=>{
    return total + item.price;
},0);


const sortItems = ()=>(
    setProducts((prev)=>(
        [...prev].sort((a,b)=>(
            a.price - b.price
        ))
    ))
)

const sortItemsNerUUp = ()=>(
    setProducts((prev)=>(
        [...prev].sort((a,b)=>(
            b.price - a.price
        ))
    ))
)

useEffect(()=>(
    localStorage.setItem("myStoreInventory",
        JSON.stringify(products)
    )
),[products])



    
  return (
    <div style={{padding: "20px"}}>
        <button onClick= {addItem}> ➕</button>
       <button onClick= {sortItems}> ↕️</button>
        <button onClick= {sortItemsNerUUp}> ↕️</button> 
        <h2>Total Value: ${total}</h2>
        <ol>
            {products.map((item)=>(
                <li><strong>{item.name}- {item.price}</strong></li>
            ))}
        </ol>

      
    </div>
  )
}

export default Rev3