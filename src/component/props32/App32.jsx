import React, { useEffect, useState } from 'react'
import Card32 from './Card32'
import "./style32.css"
import Footer32 from './Footer32';
import Header32 from './Header32';

const App32 = () => {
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
     },[])

     const removeItem =(id)=>{
             setProducts(products.filter(item=>item.id !== id)
                
             )
     }
  return (
    <div>
        <Header32
               myShop="MY SHOP"
        />
        <div className='app'>
            {products.map(item=>
                <Card32
                      key={item.id}
                     img={item.thumbnail}

                >

             <h3>{item.title}</h3>
             <h3>$ {item.price}</h3>
            <br></br>
             <button onClick={()=>removeItem(item.id)}>Remove Item</button>
                </Card32>
            )}
        </div>
        <Footer32
           foo="MY FOOTER"
            />
    </div>
  )
}

export default App32