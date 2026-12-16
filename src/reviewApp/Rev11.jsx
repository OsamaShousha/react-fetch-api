import React, { useState, useEffect } from 'react';

const Rev11 = () => {
  // Step 1: Declare your states here
const [products, setProducts] = useState([]);
 const [loading, setLoading] = useState(null);
 const [error, setError] = useState(null);
 useEffect(()=>{
  fetch("https://dummyjson.com/products")
  .then(res=>res.json())
  .then(data=>setProducts(data.products))
  .catch(err=>setError(err.message));

 
 },[])


  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>🛒 Live Store Review (Rev11)</h1>
   
      <p>Loaded: ({products.length}) Products</p>
      <ul>
        {products.map(item=>{
          return <li key={item.id}>
            <strong>{item.title} -${item.price}</strong>
          </li>
        })}
      </ul>
    </div>
  );
};

export default Rev11;
