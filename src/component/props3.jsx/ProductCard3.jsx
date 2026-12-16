import React from 'react'

const ProductCard3 = ({product, onBuy}) => {
  return (
    <div>
        <h1>{product.title}-{product.price}</h1>
        <button onClick={onBuy}>Buy Now</button>
    </div>
  )
}

export default ProductCard3