import React from 'react'

const ProductsCard9 = ({products, onBuy}) => {
  return (
    <div>
        <h3>{products.title}-{products.price}</h3>
        <button onClick={onBuy}>+</button>
    </div>
  )
}

export default ProductsCard9