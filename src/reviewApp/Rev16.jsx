import React, { useEffect, useState } from 'react'

const Rev16 = () => {
    const[products, setProducts] = useState([]);
    const[loading, setLoading]  = useState(true);
    const[error, setError]  = useState(null);

    useEffect(()=>
    {
    fetch("https://dummyjson.com/products")
    .then(res=>(res.json()))
    .then(data=>{setProducts(data.products);
         console.log("✅ API arrived:", data.products);
            setLoading(false);})
    .catch(err=>{setError(err.message)
       setLoading(false);});

    },[]);


    const handeDelete = (id=>(setProducts(prev=>
        prev.filter(item=>
            item.id !== id))));
  return (
    <div>
        {error && <h2 style={{color:"red"}}>❌ {error}</h2>}

        <ol>
            {products.map(item=>(
                <li key={item.id}>
                    <strong>{item.title}-{item.price}</strong>
                    <button onClick={()=>handeDelete(item.id)}>-</button>
                </li>
            ))}

        
        </ol>
    </div>
  )
}

export default Rev16