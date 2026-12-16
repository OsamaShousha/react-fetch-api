import React, { useEffect, useState } from 'react'
import Card16 from './Card16'

const App16 = () => {

const[products, setProducts] = useState([]);
const[loading , setLoading] = useState(true);
const[error ,setError] = useState(null);

useEffect(()=>{
    fetch("https://dummyjson.com/products")
    .then(res=>res.json())
    .then(data=>{setProducts(data.products);
        setLoading(false);
    })
    .catch(err=>{setError(err.message)
        setLoading(false)
    })
}, []);


const onBuy= (item)=>alert(`You buy ${item}`)
  return (
    <div
    style={{
        display:"flex",
        flexWrap:"wrap",
        flexDirection:"row",
        justifyContent:"center",
        gap:"30px"
    }}
    >
        {products.map(item=>
           <Card16 
         
          key={item.id}
          img={item.thumbnail}
           >
           <h3> {item.title}</h3>
           <h3>  {item.price}</h3>
          <button onClick={()=>onBuy(item.title)}>+</button>
           </Card16>
        )}
    </div>
  )
}

export default App16