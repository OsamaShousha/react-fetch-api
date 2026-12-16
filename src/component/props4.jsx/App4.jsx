import React from 'react'
import ProductCard4 from './ProductCard4'
import Card from "./Card"

const App4 = () => {
    const myProduct = {
        title:"Iphone",
        price:1223,
        catagory: "Smart Phone"
    }

    const buyNow = ()=>alert("BBuy now BNpow")
  return (
    <div>
    <Card>
        <ProductCard4
        product={myProduct}
        buyNow={buyNow}
        src={"https://placehold.co/200x140"}
        />
    </Card>
    </div>
  )
}

export default App4