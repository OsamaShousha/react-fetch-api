import React from 'react'
import ProductCard from './ProductCard'

const App = () => {
    const myProduct ={
        title:"iPhone",
        price: 1999,
        Catagory: "Telefone"
    }

    const onBuyNow = ()=>alert("Hey");
  return (
    <div>
        <ProductCard name="Osama" age ={40}
        product={myProduct}
        onBuy={onBuyNow}
        />
    </div>
  )
}

export default App