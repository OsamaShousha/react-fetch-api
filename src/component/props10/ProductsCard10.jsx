import React from 'react'

const ProductsCard10 = ({products, onBuy}) => {

  return (
    <>
      <div>{products.title}-{products.price}</div>
      <button onBuy={onBuy}>-</button>
      </>
  
  )
}

export default ProductsCard10