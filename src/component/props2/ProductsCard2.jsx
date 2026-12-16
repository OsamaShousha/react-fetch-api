import React from 'react'

const ProductsCard2 = ({products, onBuy}) => {
  return (
    <div>
        <h1>{products.title}-{products.price}</h1>
        <button onClick = {onBuy}>-</button>
    </div>
  )
}

export default ProductsCard2