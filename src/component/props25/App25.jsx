import React, { useState, useEffect} from 'react'
import Card25 from './Card25'
import Header25 from './Header25';
import Footer25 from './Footer25';
import "./style25.css";

const App25 = () => {
   const[products,setProducts]= useState([]);
   const[loading,setLoading]= useState(true);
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
   },[]);
  return (
   <>
    <div >
         
         
           <Header25
                   title="MY SHOP"
               />
        
      
         <div  className='app'>
                {products.map(item=>
            <Card25
                    key={item.id}
                    img={item.thumbnail}
                     >
                    
                <h2>{item.title}</h2>
                <h2>$ {item.price}</h2>
            </Card25>
        )}
    </div>

   
        
         </div>
<Footer25
            foo="M Footer" />
   
  
   </>
         
    
  )
}

export default App25