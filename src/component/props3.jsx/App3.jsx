import React from 'react'
import ProductCard3 from './ProductCard3'

const App3 = () => {
    const myProduct = {
        title:"Iphone",
        price: 1000,
        catagory: "Telefone"
    }

    const onBuy = ()=>alert("Buy Now");
  return (
    <div>
        <ProductCard3
        products = {myProduct}
        onBuy={onBuy}
        />
    </div>
  )
}

export default App3