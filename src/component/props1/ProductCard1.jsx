import React from 'react'

const ProductCard1 = ({products}) => {
   
  return (
    <div>
         <h1>{products.title}-{products.price}</h1>
    </div>
  )
}

export default ProductCard1