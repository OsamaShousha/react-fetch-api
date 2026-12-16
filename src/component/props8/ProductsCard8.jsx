import React from 'react'

const ProductsCard8 = ({products, onBuy}) => {
  return (
    <div>
        <h2>{products.title}</h2>
        <button onClick={onBuy}>+</button>
    </div>
  )
}

export default ProductsCard8