import React, { useEffect, useState } from 'react'

const Rev14 = () => {
const[products, setProducts] = useState([]);
const[loading, setLoading] = useState(true);
const[error, setError] = useState(null);

useEffect(()=>{
    fetch("https://dummyjson.com/products")
    .then(res=>res.json())
    .then(data=>{
        setProducts(data.products);
        setLoading(false);
    })
    .catch(err=>{
        setError(err.message);
        setLoading(false);
    })
},[])

const handelProducts = (productId)=>setProducts(prev=>prev
    .filter(item=>(
        item.id !== productId
    ))
)
  
  return (
    <div>
        {loading && <h2>Loading in prossecs</h2>}
        <ol>
            {products.map(item=>(
                <li key={item.id}>
                    <strong>{item.title}
                        -{item.price}
                    </strong>
                    <button onClick={()=>handelProducts(item.id)}>
                        -
                    </button>
                </li>
            ))}
        </ol>
       
        
    </div>
  )
}

export default Rev14