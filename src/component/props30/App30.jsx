import React, { useEffect, useState } from 'react'
import Card30 from './Card30';
import Header30 from './Header30';
import Footer30 from './Footer30';
import "./style30.css"


const App30 = () => {

    const[products,setProducts]= useState([]);
    const[loading , setLoading]= useState(true);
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
    },[])


const filterItem = (id)=>{
    setProducts(products.filter(item=> item.id !== id))
       
    }
  return (

  <>
  
  <div></div>
  <div>
      <Header30
             header="MY SHOP"
      />


      <div className='app'>
        {products.map(item=>
            <Card30
                key={item.id}
                img={item.thumbnail}

         
            >

          <h3>{item.title}</h3>
          <h3>$ {item.price}</h3>

           <button onClick={()=>filterItem(item.id)}>Remove</button>
            </Card30>
        )}
    </div>
    <Footer30
        footer="My FOOTER"     
    />
  </div>
  </>
   )
}

export default App30