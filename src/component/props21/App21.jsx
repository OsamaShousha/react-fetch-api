import React, { useEffect, useState } from 'react'
import Card21 from './Card21'
import "./style21.css";

import Header21 from './Header21';
import Footer21 from './Footer21';

const App21 = () => {

     const[products, setProducts]= useState([]);
     const[loading , setLoading]= useState(true);
     const[error , setError]= useState(null);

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
  <Header21 title="My Shop"/>

      <div
         className='app'
    >
        {products.map(item=>
            <Card21
                  className="card"
                  key={item.id}
                  img={item.thumbnail}


                  >


                <h3>{item.title}</h3>
                <h3>{item.price}</h3>
            </Card21>
        )}
    </div>
 
  <Footer21
  
  />
  </>
  )
}

export default App21