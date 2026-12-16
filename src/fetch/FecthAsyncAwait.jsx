
import React, { useEffect, useState } from 'react'

const FecthAsyncAwait = () => {

 const[products, setProducts2] = useState([]);
 const[loading2, setLoading2] = useState(true);

 useEffect(()=>{
    const fetchProducts = async ()=>{
        try{
            setLoading2(true);
            const res = await fetch("https://dummyjson.com/products");
            const data = await res.json();
            setProducts2(data.products)
        }catch(error){
             console.error("Error fetching products:", error);
        }finally{
            setLoading2(false);

        }
    };
    fetchProducts();
 },[])


  return (
    <div>  <div style={{ padding: "20px" }}>
      <h1>Products ({products.length})</h1>
      {loading2 ? (
        <p>Loading products from server...</p>
      ) : (
        <ol>
          {products.map((item) => (
            <li key={item.id}>
              <strong>{item.title}</strong> - ${item.price}
            </li>
          ))}
        </ol>
      )}
    </div>
    </div>
  )
}

export default FecthAsyncAwait