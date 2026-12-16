import React from 'react'
import { useState } from 'react';
const ReviewApp = () => {

    const[products, setProducts]= useState(
        
        [
         { id: 1, name: "Keyboard", price: 50, inStock: true},
         {id: 2, name: "Mouse", price: 25, inStock: false },
         {id: 3, name: "Monitor", price: 200, inStock: true}
        ]
    );

   

    const addProduct = (productId)=>{
        const found = products.find((item) =>item.id === productId);
        if(found)
        {
            setProducts(...products, {item, quantity: item.quantity+1} );
        }else
            {
               setProducts(prev=>[...prev,{...productId, quantity: 1}  ]);
            }
}      };

const  toggleStock = (id)=>{
    products.map((item)=>{
        if(item.id === id)
            {
                setInStack(!inStack)
            }
    })
}

    
  return (
    <div>ReviewApp</div>
  )


export default ReviewApp