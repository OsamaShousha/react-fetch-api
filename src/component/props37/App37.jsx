import React from 'react'
import Card37 from './Card37'
import "./style37.css";
import Header37 from './Header37';

import { useState, useEffect } from 'react';
import Footer37 from './Footer37';

const App37 = () => {

const[products, setProducts]= useState([]);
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
    const remove = (id)=>(setProducts(products.filter(item=> item.id !== id)));
  return (
    <div>
          <Header37
               shop="MY SHOP"
          />
        
        <div className='app'>
                  {loading && (<h2>Loading...</h2>)}
                  {error && (<h2>Faild... {error}</h2>)}
                 {products.map(item=>
                    <Card37
                            key={item.id}
                            img={item.thumbnail}

                    >



                        <div>
                            <h2>{item.title}</h2>
                            <h2> $ {item.price}</h2>
                        </div>

                        <button onClick={()=>remove(item.id)}>Remove</button>
                    </Card37>
                 )}
        </div>

         <Footer37
                   foo="MY FOOTER"
         />
    </div>
  )
}

export default App37