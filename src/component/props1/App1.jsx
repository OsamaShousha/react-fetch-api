import React from 'react'
import ProductCard1 from './ProductCard1'

const App1 = () => {
const myProducts = {
    title: "Iphone",
    price: 1999,
    kind: "telef"

}

  return (
    <div>
        <ProductCard1
        products = {myProducts}
        />
        
    </div>
  )
}

export default App1