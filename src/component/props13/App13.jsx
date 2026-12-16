import React, { useEffect, useState } from 'react'
import Card13 from './Card13'
const App13 = () => {
 const[products, setProducts] = useState([]);
 const[loading , setLoading] = useState(true);
 const[error, setError] = useState(null);

  useEffect(()=>{
      fetch("https://dummyjson.com/products")
      .then(res=>res.json())
      .then(data=>{setProducts(data.products);
        setLoading(false)
      })
      .catch(err=>{setError(err.message);
        setLoading(false);
      });
  },[]);

  const onBuy = (title)=>alert(`You Buy: ${title}`);
  return (
    <div
    style={{
                display:"flex",
                flexDirection:"row",
                 flexWrap:"wrap",
                 justifyContent: "center",
                gap:"20px"
            
            }}>
         {loading && <h2>Loading ...</h2>}
         {error && <h2>Failed to load</h2>}

        

        {products.map(item=>(
            <Card13
            
            key={item.id}
            img={item.thumbnail}
            >
             
              <h3>{item.title}</h3>
              <h3>${item.price}</h3>
                <button onClick = {()=>onBuy(item.title)}>+</button>
            </Card13>
        ))}
    </div>
  )
}

export default App13