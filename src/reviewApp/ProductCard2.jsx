import React from 'react'

const ProductCard2 = ({product, onBuy}) => {
  return (
    <div>
        <h2>{product.title}-{product.price}</h2>
        <p>Catagory:{product.catagory}</p>
        <button onClick={onBuy}>Buy Now</button>
    </div>
  )
}

export default ProductCard2