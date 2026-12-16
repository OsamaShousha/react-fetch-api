import React, { useEffect, useState } from 'react'

const Rev19 = () => {

     const[products, setProducts] = useState([]);
     const[loading, setLoading] = useState(true);
     const[error, setError]  = useState(null);

     useEffect(()=>
        {
            fetch("https://dummyjson.com/products")
            .then(res=>
                res.json())
            .then(data=>
                {
                    setProducts(data.products)
                    setLoading(false)
                })

            .catch(err=>
                {
                    setError(err.message)
                    setLoading(false)
                })
        },[]);

 
        const handelDelete = (id=>
            
                setProducts(prev=>
                    
                        prev.filter(item=>
                            item.id !== id

                            ) ));

  return (
    <div>
        {loading && <h2>Products Loading ...</h2>}

        <ol>
            {
                products.map(item=>
                    (
                        <li key={item.id}>
                            <strong>{item.title}-{item.price}</strong>

                            <button onClick={()=>handelDelete(item.id)}>-</button>
                        </li>
                    ))
            }
        </ol>
    </div>
  )
}

export default Rev19