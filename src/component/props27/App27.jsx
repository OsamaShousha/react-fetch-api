import React from 'react'
import Card27 from './Card27'
import Header27 from './Header27'
import { useState, useEffect } from 'react'
import "./style27.css"



const App27 = () => {

   const[products,setProducts] = useState([]);
   const[loading, setLoading] = useState(true);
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
    },[]);

  

  return (

   <>
    <Header27
         title="MY SHOP"
    />

    <div className='app'>
       
    
      <div>
        
      
        </div> 
      {products.map(item=>
                           <Card27  
                              key={item.id}
                           img={item.thumbnail}
                           
                           >

                           <h2>{item.title}</h2>
                           <h2> $ {item.price}</h2>

                         
                           </Card27>
      )}
      



    </div>
   </>
   
  )
}

export default App27