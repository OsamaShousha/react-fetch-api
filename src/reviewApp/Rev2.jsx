import React from 'react'
import { useState } from 'react'

const Rev2 = () => {
  const[products, setProducts] = useState(
    [
        { id: 1, name: "Keyboard", price: 50, inStock: true },
        { id: 2, name: "Mouse", price: 25, inStock: false },
        { id: 3, name: "Monitor", price: 200, inStock: true }
    ]
  );

  function addItem()
  {
   const  product = { id: 7, name: "Headphones", price: 80, inStock: true};
   const found = products.find((item)=>{
    return item.id === product.id
   })
  if(found)
  {
    setProducts((prev)=>[...prev]);
  }else
    {
      setProducts((prev)=>[...prev, product])
    }
  
  }
  return (
    <div>
      <h1>We have ({products.length}) Products</h1>
      <ol>
           {products.map((item)=>{
          return <li key={item.id}><strong>{item.name} = ${item.price}</strong></li>
      })}
      </ol>
      <button onClick={addItem}><h1>+</h1></button>
   
     
    </div>
  )
}

export default Rev2