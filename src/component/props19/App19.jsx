import React, { useEffect, useState } from 'react'
import Card19 from './Card19'

const App19 = () => {

  const[products , setProducts] = useState([]);
  const[loading  ,setLoading] = useState(true);
  const[error, setError] = useState(null);

  useEffect(()=>{
    fetch("https://dummyjson.com/products")
    .then(res=>res.json())
    .then(data=>{setProducts(data.products);
        setLoading(false);
    })
    .catch(err=>{setError(err.message);
        setLoading(false);
    })
  },[])

  const onBuy = (item)=>alert(`You buy: ${item}`)

  return (
   

         <div
    style={{
        display:"flex",
        justifyContent:"center",
        flexDirection:"row",
        flexWrap:"wrap",
        gap:"20px",
        borderRadius:"20px"
    }}
    >
        {products.map(item=>
           <div>

              <Card19
            key={item.id}
            img={item.thumbnail}

                >

                <h3>{item.title}</h3>
                <h3>{item.price} $</h3>
                <button onClick={()=>onBuy(item.title)}>+</button>
            </Card19>
           </div>
          
        )}
    </div>
   
   
  )
}

export default App19