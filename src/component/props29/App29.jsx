import React from 'react'
import Header29 from './Header29'
import Footer29 from './Footer29'
import Card29 from './Card29'
import { useState, useEffect } from 'react'
import "./style29.css"

const App29 = () => {
    const[products, setProducts]= useState([]);
    const[loading,setLoading]= useState(true);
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
  return (
    <div>
        <Header29
        shop="MY SHOP"
        />
        <div className='app'>
        {products.map(item=>
            <Card29
                    key={item.id}
                    img={item.thumbnail}

                    
            >
                <h3>{item.title}</h3>
                <h3>$ {item.price}</h3>
            </Card29>
        )}
        </div>
        <Footer29/>
    </div>
  )
}

export default App29