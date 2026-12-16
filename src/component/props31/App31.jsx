import React, { useEffect, useState } from 'react'
import Card31 from './Card31';
import Header31 from './Header31';
import Footer31 from './Footer31';
import "./style31.css"

const App31 = () => {


    const[products,setProducts]= useState([]);
const[loading,setLoading]= useState(true);
const[error,setError]= useState(null);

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

const remove = (id)=>{setProducts(products.filter(item=>item.id !== id))};


  return (


    <div >
         <Header31
                title="MY SHOP"
         />

        <div className='app'>
            {loading && <h2>Loading Products...</h2>}
            {error && <h2>Falid toLoad Products...</h2>}
        {products.map(item=>
        
            <Card31
                    key={item.id}
                   img={item.thumbnail}
            >

                <h3>{item.title}</h3>
                <h3>$ {item.price}</h3>

                <button onClick={()=>remove(item.id)}>Remove</button>
                <button></button>
            </Card31>
        )}
        </div>
        <Footer31
               title="MY FOOTER"
        />
    </div>
  )
}

export default App31