import React from 'react'

const ProductCard5 = ({products, onBuy}) => {
  return (
    <div>
        <h1>{products.title}-{products.price}</h1>
        <button onClick = {onBuy}>+</button>
    </div>
  )
}

export default ProductCard5