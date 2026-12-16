import React from 'react'
import Card26 from './Card26'
import "./style26.css";
import { useState, useEffect } from 'react';
import Header26 from './Header26';
import Footer26 from './Footer26';

const App26 = () => {

    const[products, setProducts]= useState([]);
    const[loading, setLoading]= useState(true);
    const[error, setError]= useState(null);

    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then(res=>res.json())
        .then(data=>{setProducts(data.products);
            setLoading(fales);
        })
        .catch(err=>{setError(err.message);
            setLoading(false);
        })
    },[]);



   
  return (


    <>
    <Header26
               title="MY SHOP"
          />
    
       <div
    className='app'
    >
      

      {products.map(item=>
        <Card26
              key={item.id}
              img={item.thumbnail}
        
        >
            <h3>{item.title}</h3>
            <h3>$ {item.price}</h3>
          <button onClick >+</button>
          <button onClick >-</button>
        </Card26>
      )}
    </div>

    <Footer26
                 foo="I'm Footer"
    />
    </>
 
  )
}

export default App26