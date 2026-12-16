import React, { useEffect, useState } from 'react'
import ProductsCard9 from './ProductsCard9'
import Card9 from './Card9';

const App9 = () => {
  const[products,setProducts] = useState([]);
  const[loading, setLoading] = useState(true);
  const[error, setError] = useState(null);

    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then(res=>res.json())
        .then(data=>{setProducts(data.products),
            setLoading(false);
        })
        .catch(err=>{setError(err.message),
            setLoading(false);
        })
    },[]);

//   const  products={
//         title:"Iphone",
//         price:1222
//     }



    const onBuy=()=>alert("hello from App9");
  return (
   <Card9>
    <div>
        {loading && <h2>Products loading...</h2>}
        {error && <h3>Falied to load</h3>}
       <ol>
          {products.map(item=><Card9>
           <li key={item.id}>
            <strong>{item.title}---{item.price}</strong>
            <button onClick={onBuy}>-</button>
           </li>
           </Card9>
        )};
       </ol>
      
        {/* <ProductsCard9
        products={products}
        onBuy={onBuy}
        /> */}
    </div>
   </Card9>
  )
}

export default App9