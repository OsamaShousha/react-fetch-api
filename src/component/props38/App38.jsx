import React, { useEffect, useState } from 'react'
import Card38 from './Card38'
import Footer from './Footer38'
import "./style38Header.css"

import "./style38.css";
import Header38 from './Header38';

const App38 = () => {
  const[products, setProducts]=  useState([]);
  const[loading, setLoading]=  useState(true);
  const[error, setError]=  useState(null);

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

    const remove =(id)=>{setProducts(products.filter(item=> item.id !== id))}
  return (
    <div>

        <div className="header">
            <Header38 shop="MY SHOP"/>
        </div>

              {loading && <h2>Loading products...</h2>}
               {error && <h2>Failed to load: {error}</h2>}

           <div className="app">
            {products.map(item=>
                <Card38
                       key={item.id}
                       img={item.thumbnail}
                >

                    <h3>{item.title}</h3>
                    <h3>$ {item.price}</h3>

                    <div className='btnA' 
                         
                    > <button className='btnR' onClick={()=>remove(item.id)}>Remove</button></div>
                </Card38>
            )}
           </div>

        <div className="header">

            <Footer foo="© 2026 All rights reserved."/>
        </div>
    </div>
  )
}

export default App38