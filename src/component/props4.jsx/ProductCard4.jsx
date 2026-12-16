import React from 'react'

const ProductCard4 = ({product, buyNow, src}) => {
  return (
    <div>
        <h1>{product.title}-{product.price}</h1>
        <h1>Cata: {product.catagory}</h1>
        <button onClick={buyNow}>Buy Now</button>
        <img src={src} alt="" />
        <h1>"Osama from Pro"</h1>
    </div>
  )
}

export default ProductCard4