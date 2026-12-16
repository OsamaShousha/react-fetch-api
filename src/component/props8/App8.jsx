import React from "react";
import Card8 from "./Card8";
//import ProductsCard8 from './ProductsCard8';
import { useState, useEffect } from "react";

const App8 = () => {
//   const products = {
//     title: "Iphone",
//     price: 1222,
//   };

  const onBuy = () => alert("Hej from App8");

const[products, setProducts]= useState([]);
const[loading, setLoading]= useState(true);
const[error, setError]= useState(null);

useEffect(()=>{
    fetch("https://dummyjson.com/products")
    .then(res=>res.json())
    .then(data=>{setProducts(data.products)
        setLoading(false);
    })
    .catch(err=>{setError(err.message)
        setLoading(false);
    })
},[]);

  return (
    <Card8>
      <div>
        <ol>
            {products.map(item=>(
                <li key={item.id}>
                    <strong>{item.title}-{item.price}</strong>
                   <button onClick={onBuy}>+</button>
                </li>
            ))}
        </ol>
      
      </div>
    </Card8>
  );
};

export default App8;
