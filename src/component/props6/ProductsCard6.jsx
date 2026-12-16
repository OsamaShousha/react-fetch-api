import React from 'react'
import Card6 from './Card6'
const ProductsCard6 = ({products, onBuy}) => {
  return (
    <div>
       <Card6>
         <h1>{products.title}-----{products.price}</h1>
       </Card6>

      <Card6>
         <Card6>
          <button onClick={onBuy}>+</button>
       </Card6>
      </Card6>
      
    </div>
  )
}

export default ProductsCard6