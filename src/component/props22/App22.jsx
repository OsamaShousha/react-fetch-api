import React, { useEffect, useState } from 'react'
import "./style22.css";
import Card22 from './Card22';
import Header22 from './Header22';
import Footer22 from "./Footer22"

const App22 = () => {
  const[products, setProducts] = useState([]);
  const[loading, setLoading] = useState(true);
  const[error, setError] = useState();

  useEffect(()=>{
    fetch("https://dummyjson.com/products")
    .then(res=>res.json())
    .then(data=>{setProducts(data.products);
        setLoading(false)
    })
    .catch(err=>{setError(err.message);
        setLoading(false);
    })
   
  },[]);



  return (
   <>
   
    <div>
  <Header22
           title="My Shop"
        />

       
       <div className="app">

         {products.map(item=>
               <Card22
                     key={item.id}
                     img={item.thumbnail}
                     >

            <h3> {item.title}</h3>
            <h3> $ {item.price}</h3>
        </Card22>
        )}
       </div>
        
    </div>
      <Footer22
              foot="Hello from Footer"
      /> 
   </>
  )
}

export default App22