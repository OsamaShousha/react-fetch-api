import React, { useEffect, useState } from 'react'
import Card35 from './Card35'
import "./style35.css";
import Header35 from './Header35';
import Footer35 from './Footer35';

const App35 = () => {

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

    const remov = (id)=>setProducts(products.filter(item=>item.id != id))


  return (
    <div>
      <div>
          <Header35
                shop="MY SHOP"
        />
      </div>
        <div className='app'>
             {products.map(item=>
                <Card35
                     key={item.id}
                      img={item.thumbnail}
                
                >


             <div className='button'>
                 <h3>{item.title}</h3>
              <h3>$ {item.price}</h3>
             </div>
            <button onClick={()=>remov(item.id)}>Remove</button>
                </Card35>
             )}

            
        </div>
      
          <div>
               <Footer35  
                      foo="MY FOOTER"
               />
          </div>
        </div>
     
  
     
   
  )
}

export default App35