import React from 'react'
import ProductCard2 from "./ProductCard2"



// const ProductCard = ({product,onBuy})=>{
//     return <div style={{border:"2px solid #0070f3",
//         padding: "10px", margin:"10px 0", borderRadius:"8px"
//     }}>
//         <h4>{product.title}-{product.price}</h4>
//         <p>Category: {product.category}</p>

//         <button onClick={()=>onBuy(product.title)}>Buy Now 🛒</button>
//     </div>
//}
const Rev24 = () => {
    const myLaptop = {
        id:101,
        title: "MyBook Pro",
        price: 1999,
        category: "Laptops"
    }

     const handelBuy = (itemTitle)=>{
        alert("You bought: "+ itemTitle);
   
     }

  return (
    <div>
        <ProductCard2 product={myLaptop}
        onBuy={handelBuy}/>

    </div>
  )
}

export default Rev24