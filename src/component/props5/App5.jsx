import React from 'react'
import ProductCard5 from './ProductCard5';
const App5 = () => {
   const products = {
        title: "Iphone",
        price: 2222,
    }

    const onBuy = ()=>alert("Hello App5");
  return (
    <div>
        <ProductCard5
        products = {products}
        onBuy = {onBuy}
        />
    </div>
  )
}

export default App5