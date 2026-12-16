import React, { useEffect, useState } from 'react'
import Card23 from "./Card23"
import "./style23.css";
const App23 = () => {

   const[products, setProducts] = useState([]);
   const[loading, setLoading] = useState(true);
   const[error, setError] = useState(null);

   useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then(res=>res.json())
        .then(data=>{setProducts(data.products);
            setLoading(false);
        })
        .then(err=>{
            setError(err.message);
            setLoading(false);
        })
   },[]);
  return (
   <>
    <div   className="card">
        
         {products.map(item=>
            <Card23  
                  key={item.id}
                  img = {item.thumbnail}

                 >

               <h3>{item.title}</h3>


               <h3> $ {item.price}</h3>
             
                 </Card23>

       )}
                
      
    </div>
   </>
  )
}

export default App23