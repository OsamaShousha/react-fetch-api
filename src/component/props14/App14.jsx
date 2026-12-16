import React, { useEffect, useState } from 'react'
import Card14 from './Card14'

const App14 = () => {
    const[products, setProducts]= useState([]);
    const[loading ,setLoading]= useState();
    const[error,setError]= useState(null);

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
     }, []);
     
     const onBuy =(title)=>alert(`YOU BUY:${title}`);
  return (
    <div
    style={{
        display:"flex",
        flexDirection:"row",
        gap:"20px",
        flexWrap:"wrap",
        justifyContent:"center"
        
    }}>

        {products.map(item=>
            <Card14
            key={item.id}
            img={item.thumbnail}
            >
         <h3>{item.title}</h3>
         <h3>{item.price}</h3>

         <button onClick={()=>onBuy(item.title)}>
            +

         </button>
            </Card14>
        )}
    </div>
  )
}

export default App14