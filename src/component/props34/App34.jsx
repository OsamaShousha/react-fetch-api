import React, { useEffect, useState } from 'react'
import Card34 from './Card34'
import "./style34.css"
import Header34 from './Header34';
import Footer34 from './Footer34';



const App34 = () => {
   const[products, setProducts]= useState([]);
   const[loading, setLoading]= useState(true);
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


    const remove =(id)=>(setProducts(item=>products.filter(item=>item.id !== id)))
  return (

    <div>
        <Header34
                  shop="MY SHOP"
        />

        <div className='app'>
               {products.map(item=>
                <Card34
                         key={item.id}
                        img={item.thumbnail}
                
                >


                  <div>
                      <h3>{item.title}</h3>
                    <h3>$ {item.price}</h3>
                  </div>

                  
                     <button className='button' onClick={()=>remove(item.id)}>REMOVE</button>
                  
                </Card34>
               )}
        </div>
         <Footer34
                   foo="MY FOOTER"
         
         />
    </div>
  )
}

export default App34