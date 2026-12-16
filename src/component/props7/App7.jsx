import React, { useEffect,useState } from 'react'
import ProductCard7 from './ProductCard7'
import Card7 from './Card7'

const App7 = () => {
//    const  products = {
//     title: "Iphone",
//     price: 1222,
//    }


const[products,setProducts] = useState([]);
const[loading,setLoading] = useState(true);
const[error,setError] = useState([null]);

useEffect(()=>{
    fetch("https://dummyjson.com/products")
    .then(res=>res.json())
    .then(data=>{setProducts(data.products);
        setLoading(false);})
    
    .catch(err=>{setError(err.message)},
         setLoading(false)
)
}, []);

   const onBuy = ()=>alert("Hello App7");
  return (
    <div>
        <ol>
        {products.map(item=>
            <Card7>
                <li key={item.id}>
                    <strong>{item.title}-{item.price}</strong>
                </li>
            </Card7>
        )}
        </ol>
     <Card7>
           <ProductCard7
        products = {products}
        onBuy = {onBuy}
        />
     </Card7>
    </div>
  )
}

export default App7