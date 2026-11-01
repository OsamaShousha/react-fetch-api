
//https://dummyjson.com/products

import React, { useEffect, useState } from 'react'

const FetchData = () => {

const[products , setProducts]= useState([]);

const[loading, setLoading]= useState(true);

useEffect(()=>{
 
   const fetchingData = async ()=>{
    try{
          const fetchingRowData = await   fetch("https://dummyjson.com/products")
          const confertingData = await fetchingRowData.json()
          setProducts(confertingData.products)
    
    
    }catch(error){
            console.error("Error fetching products:", error);
    }finally{
            setLoading(false);

        }
   }
    fetchingData();

}, [])


  return (
    <div>  <div style={{ padding: "20px" }}>
      <h1>Products ({products.length})</h1>
      {loading ? (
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

export default FetchData