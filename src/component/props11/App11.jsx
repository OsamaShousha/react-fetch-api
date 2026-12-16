import React, { useEffect, useState } from 'react'
import ProductsCard11 from './ProductsCard11'
import Card11 from './Card11'

const App11 = () => {
   const[products, setProducts] = useState([]);
   const[loading , setLoading] = useState(true);
   const[error, setError] = useState(null);

    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then(res=>res.json())
        .then(data=>{setProducts(data.products);
            setLoading(false);
        })
        .catch(err=>{
            setError(err.message);
            setLoading(false);
        })
    }
    ,[])
   
    const onBuy = ()=>alert("Hello from App11")
  return (
    <div>
        {loading && <h2>Products LOading...</h2>}
        {error && <h2>Failed to Load...</h2>}

        <div
        style={{display:"flex",
            flexDirection:"row",
            flexWrap:"wrap"
        }}>
            {products.map(item=>
                <Card11 key={item.id}
                img={item.thumbnail}>

                    <h3>{item.title}</h3>
                    <p>${item.price}</p>
                    <button onClick={onBuy}>+</button>

                </Card11>
            )}
        </div>
        {/* <ProductsCard11/> */}
    </div>
  )
}

export default App11