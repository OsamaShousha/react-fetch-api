import React, { useState, useEffect } from 'react'
import Card18 from './Card18';
const App18 = () => {

    const[products , setProducts]= useState([]);
    const[ loading, setLoading]= useState(true);
    const[error, setError]= useState(null);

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

    },[]);
    
  return (
    <div
    style={{
        display:"flex",
        flexDirection:"row",
        flexWrap:"wrap",
        justifyContent:"center",
        gap:"20px"



    }}
    >

        {products.map(item=>
            <Card18
            key={item.id}
            img={item.thumbnail}
            >
                <h3>{item.title}</h3>
                <h3>{item.price}</h3>
            </Card18>
        )}
    </div>
  )
}

export default App18