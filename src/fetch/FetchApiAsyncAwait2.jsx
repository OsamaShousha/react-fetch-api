import React, { useEffect, useState } from 'react'

const FetchApiAsyncAwait2 = () => {

    const[products, setProducts] = useState([]);
    const[loading, setLoading] = useState(true);

    useEffect(()=>{
       const fetching = async ()=>{
        try{
            setLoading(true);
            const res = await fetch("https://dummyjson.com/products");
            const data = await res.json();
            setProducts(data.products);
           

        }catch(error){
             console.log("Message error", error);
        }finally{
             setLoading(false)
        }
       }
       fetching();
    },[]);
  return (
    <div>
        <h1>Products : ({products.length})</h1>
      
       {loading ? (<p>Products are i proscec..</p>): (
        products.map((item)=>(
          <ol>
            <li key={item.id}><strong>{item.title} - ${item.price}</strong></li>
          </ol>
        ))
          
       )}
     
     
       
    </div>
  )
}

export default FetchApiAsyncAwait2