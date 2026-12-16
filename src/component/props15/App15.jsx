import React, { useEffect, useState } from 'react'
import Card15 from './Card15';

const App15 = () => {
   const[products, setProducts,]= useState([]);
   const[loading,setLoading]= useState(true);
   const[error,setError]= useState(null);

    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then(res=>res.json())
        .then(data=>{setProducts(data.products);
            setLoading(false)
        })
        .catch(err=>{
            setError(err.message);
            setLoading(false);
        })
    },[]);


    const onBuy = (item)=>alert(`You Buy ${item}`)
  return (
    <div
    style={{
        display:"flex",
        flexWrap:"wrap",
        flexDirection:"row",
        justifyContent:"center",
        gap:"20px",
    }}
    >



        {products.map(item=>
            <Card15
            key={item.id}
            img={item.thumbnail}
            >
                <h3>{item.title}</h3>
                <h3>Price: ${item.price}</h3>
                <button onClick={()=>onBuy(item.title)}>+</button>
            </Card15>
        )}
    </div>
  )
}

export default App15