import React, { useEffect, useState } from 'react'
import ProductsCard6 from './ProductsCard6'
import Card6 from './Card6'
const App6 = () => {
    const [products, setProducts] = useState([]);
    const[loading, setLoading] = useState(true);
    const[error, setError] = useState(null);

    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then(res=>res.json())
        .then(data=>{setProducts(data.products)}
            ,setLoading(false))
        .catch(err=>setError(err.message))
    }, []);

    const onBuy = ()=>alert("HHello App6");
  return (
    <div>
      <Card6>
        <ol>
              {products.map(item=>
                // <li key= {item.id}>
                  <ProductsCard6 products={item} onBuy={onBuy} />
                   // <strong>{item.title}-{item.price}</strong>
                //      <button onClick={onBuy}>+</button>
                // // </li>
              )}

              {/* <ProductsCard6 products={item} onBuy={onBuy} /> */}
        </ol>
      
      
        
      </Card6>
    </div>
  )
}

export default App6