import React, { useState, useEffect } from 'react'

const Rev13 = () => {
    const[products, setProducts]= useState([]);
    const[error, setError]=useState(null);
    const[loading, setLoading] = useState(false);


    useEffect(()=>
        {
            fetch("https://dummyjson.com/products")
            .then(res=>res.json())
            .then(data=>setProducts(data.products))
            .catch(err=>setError(err.message))
        },
         []);

         const handelDelete = (productId)=>setProducts(prev=>
            prev.filter(item=>
                item.id !== productId
            )
         )
  return (
    <div>
        {loading && <h2>Loading...</h2>}
        {error && <h2 style={{color:"red"}}>{error}</h2>}
        <ol>
            {products.map(item=>(
                <li key={item.id}>
                    <strong>{item.title}-:{item.price}</strong>
                    <button onClick={()=>handelDelete(item.id)}>❌</button>
                    </li>
            ))}
        </ol>
    </div>
  )
}

export default Rev13