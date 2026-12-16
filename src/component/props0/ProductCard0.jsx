import React from 'react'

const ProductCard = ({product, name, age, onBuy}) => {
  return (
    <div>
        <h1>{name}</h1>
        <h2>{age}</h2>
        <h3>{product.title}-{product.price}</h3>
       
        <button onClick={onBuy}>Buy Now</button>

    </div>
  )
}

export default ProductCard