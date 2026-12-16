import React from 'react'
import ProductsCard2 from './ProductsCard2'

const App2 = () => {
    const products =
    {
        title: "Iphone",
        price: 1222,
    }

    const onBuy = ()=>alert("Hello");
  return (
    <div>
        <ProductsCard2
          products = {products}
          onBuy = {onBuy}
        />
    </div>
  )
}

export default App2