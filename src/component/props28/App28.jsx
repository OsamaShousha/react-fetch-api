import React, { useEffect, useState } from 'react'
import Card28 from './Card28';
import "./style28.css"
import Header28 from './Header28';
import Footer28 from './Footer28';

const App28 = () => {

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


   
  return (
    <div >
        <div>

             <Header28
              title="MY SHOP"
      />
        </div>
     <div className='app'>

           {products.map(item=>
                <Card28
                         key={item.id}
                         img={item.thumbnail}
                         >


                    <h3>{item.title}</h3>
                    <h3>$ {item.price}</h3>
                </Card28>
           )}
       
     </div>
        <div>
            <Footer28
             foo="My Footer"
             
             />
        </div>
    </div>
  )
}

export default App28