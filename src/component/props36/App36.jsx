import React, { useState, useEffect } from 'react'
import Card36 from './Card36'
import Header36 from './Header36';
import Footer36 from './Footer36';
import "./style36.css";


const App36 = () => {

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

    const filterItems = (id)=>setProducts(products.filter(item=> item.id !== id))
  return (
    <div>

        {loading && <h2>Loading products ...</h2>}
        {error && <h2>Failed to load: {error}</h2>}
        <div className="headerInApp">

            <Header36
                       shop="MY SHOP"
            
            ></Header36>
        </div>



                <div className="app">

                  {products.map(item=>
                    <Card36
                             key={item.id}
                             img={item.thumbnail}
                           >
                          <h3>{item.title}</h3>
                          <p>$ {item.price}</p>
                        <button className="filter" onClick={()=>filterItems(item.id)}>Remove</button>
                    </Card36>
                  )}


                </div>



               <div className="footerInApp">

                <Footer36
                      shop="MY FOOTER"
                ></Footer36>
               </div>

    </div>
  )
}

export default App36