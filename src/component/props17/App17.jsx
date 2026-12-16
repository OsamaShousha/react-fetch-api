import React from 'react'
import { useState,useEffect } from 'react';
import Card17 from './Card17';
const App17 = () => {

const[products, setProducts] = useState([]);
const[loading, setLoading] = useState(true);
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
},[]);

const onBuy = (item)=>alert(`You buy ${item}`)
  return (

  
    <div
    style={{
        display:"flex",
        flexDirection:"row",
        justifyContent:"center",
        gap:"20px",
        flexWrap:"wrap"
    }}
    >

        {products.map(item=>
            <Card17
            key={item.id}
            img={item.thumbnail} 
            >

                <h3>{item.title}</h3>
                <h3>{item.price}</h3>
                <button onClick={()=>onBuy(item.title)}>+</button>
            </Card17>
        )}
    </div>
  )
}

export default App17