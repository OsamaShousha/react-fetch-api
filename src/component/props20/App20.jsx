import React, { useEffect, useState } from 'react'
import Card20 from './Card20';
import Header20 from './Header20';
import  "./style.css";



const App20 = () => {

     const[products , setProducts]= useState([]);
     const[loading, setLoading]= useState(true);
     const[error, setError]= useState(null);


    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then(res=>res.json())
        .then(data=>{setProducts(data.products);
            setLoading(false);
        })
        .catch(err=>{setError(err.message);
            setLoading(false);
        })
    },[]);



    const onBuy = (title)=>alert (`YOU BUY ${title}`)
  return (
    <div>
    <Header20 title = "My Shop"/>

    <div
        style={{
            display:"flex",
            justifyContent:"center",
            gap:"20px",
            flexWrap:"wrap"

        }}
    >
      
        {products.map(item=>
            <Card20 key={item.id}
             img = {item.thumbnail}
            >

                
                <h3>{item.title}</h3>
                <h3>$ {item.price}</h3>
                <button onClick={()=>onBuy(item.title)}
                >+</button>
            </Card20>
        )}
    </div>


    </div>
  )
}

export default App20