import React from 'react'

const ProductCard = ({product,onBuy})=>(
    <>
        <div style={{border:"2px solid #0070f3",
        padding: "10px", margin:"10px 0", borderRadius:"8px"
    }}>
        <h4>{product.title}-{product.price}</h4>
        <p>Category: {product.category}</p>

        <button onClick={()=>onBuy(product.title)}>Buy Now 🛒</button>
    </div></>)
 

  export default ProductCard