import React from 'react'
import { useState, useEffect } from 'react'
const Rev12 = () => {
    const[products, setProducts] = useState([]);
    const[loading, setLoading] = useState(false);
    const[error, setError]= useState(null);

    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then(res=>res.json())
        .then(data=>setProducts(data.products))
        .catch(err=>setError(err.message))

}, [])
  return (
    <div>
        <h2>({products.length})</h2>
        <ol>
            {products.map(item=>(
                <li key={item.id}><strong>{item.title}-{item.price}$</strong></li>
            ))}
            
        </ol>
    </div>
  )
}

export default Rev12