import React from 'react'
import ProductsCard10 from './ProductsCard10'
import { useState, useEffect } from 'react'
import Card10 from './Card10'

const App10 = () => {

const[products, setProducts]= useState([]);
const[loading ,setLoading]= useState(true);
const[error, setError]= useState(null);

useEffect(()=>{
    fetch("https://dummyjson.com/products")
    .then(res=>res.json())
    .then(data=>{
        setProducts(data.products),
        setLoading(false)
    })
    .catch(err=>{
        setError(err.message),
        setLoading(false)
    })
}, []);


const onBuy=()=>alert("Hello from app10");

    // const products = {
    //     title:"Iphone",
    //     price:12222
    // }

    // const onBuy = ()=>alret("Hello from App10")
  return (
    <div>

      <Card10>
          {loading && <h2>Products Loading...</h2>}
        {error && <h2>Failed to load...</h2>}

        <ol>
            {products.map(item=>
               <Card10>
                 <li key={item.id}>
                    <strong>
                        {item.title}-{item.price}
                    </strong>
                    <button onClick={onBuy}>+</button>
                </li>
               </Card10>
            )}
        </ol>
      </Card10>



        {/* <Card10>
            <ProductsCard10
            products={products}
            onBuy={onBuy}
            />
        </Card10> */}
    </div>
  )
}

export default App10