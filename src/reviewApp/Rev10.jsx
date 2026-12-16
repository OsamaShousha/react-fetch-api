import React from 'react'
import { useState } from 'react'
const Rev10 = () => {





const [colors, setColors] = useState(["red", "blue", "green"]);

const [todos, setTodos] = useState([
  { id: 1, text: "Eat", done: false },
  { id: 2, text: "Sleep", done: false }
]);

setColors(prev=>prev.filter((item)=>
item !== "blue"));

setTodos(prev=>prev.map((t)=>(
    t.id === 1 ? {...item, done: true }: t
)

const [cart, setCart] = useState([
  { id: 1, name: "Book" }
]);

setCart(prev=>[...prev, {id: 2, name: "Pen"}])



const [users, setUsers] = useState([
  { id: 10, name: "Ali", active: false },
  { id: 20, name: "Sara", active: false }
]);


setUsers(prev=>prev.map(u=>(
u.id === 10 ? {...u, active:  true}: u
)


const [posts, setPosts] = useState([
  { id: 101, title: "React is awesome", likes: 5 },
  { id: 102, title: "JavaScript Tips", likes: 12 },
  { id: 103, title: "My Portfolio", likes: 20 }
]);

setPosts(prev=>prev.map(p=>(
    p.id === 102?{...p, likes: p.likes+1}: p
)))

const store = [
  { id: 1, name: "Keyboard", category: "Tech", price: 50, inStock: true },
  { id: 2, name: "Desk", category: "Furniture", price: 150, inStock: false },
  { id: 3, name: "Mouse", category: "Tech", price: 30, inStock: true },
  { id: 4, name: "Chair", category: "Furniture", price: 80, inStock: true }
];

const favoriteIds = [1, 3];

// store.find((s=>s.name==="Desk"));

// favoriteIds.includes(2);

// store.filter(item=>item.inStock === true);

const stores = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Keyboard", price: 75 }
];

console.log(stores.map(item=>({...item, salePrice: item.price * 0.9})));
stores.sort((a,b)=>[...item, a.price - b.price]);
stores.reduce((acc, a)=>(acc = a.price), 0);
















//     const [products] = useState([
//   { id: 101, title: "iPhone 15" },
//   { id: 102, title: "MacBook Air" },
//   { id: 103, title: "Sony Headphones" }
// ]);

// const [wishlist, setWishlist] = useState([101]);

// const toggelewishlist = (productId)=>{
//  setWishlist(prev=>{
//     const exits = prev.includes(productId=>(
       
//     ))
//     if(exits)
//     {
//         return prev.filter((id)=>(
//             id !== productId
//         ))
//     }else
//     {
//         [...prev, productId ]
//     }
//  })

// }
  return (
    <div>
        <ol>
            {products.map(item=>
                <li key={item.id}>{item.title}
                 <button onClick={()=>toggelewishlist(item.id)}> {wishlist.includes(item.id) ? "❤️" : "🤍"}</button>
                </li>
            )}
           
        </ol>
       
    </div>
       
  )
}

export default Rev10

