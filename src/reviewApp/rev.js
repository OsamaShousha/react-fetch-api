


// const products = [
//   { id: 1, name: "Gaming Laptop", category: "Electronics", price: 1200, inStock: true },
//   { id: 2, name: "Wireless Mouse", category: "Electronics", price: 30, inStock: false },
//   { id: 3, name: "Coffee Mug", category: "Kitchen", price: 15, inStock: true },
//   { id: 4, name: "Mechanical Keyboard", category: "Electronics", price: 90, inStock: true },
//   { id: 5, name: "Blender", category: "Kitchen", price: 60, inStock: false },
// ];

// const inStockCount = products.reduce((acc, item)=>{
//   if(item.inStock){
//   return{
//     count: acc.count +1 ,
//     total: acc.total + item.price
//   }
// }return acc;
// },{count: 0, total:0});

// console.log(inStockCount);

// const numbers = [10, 20, 30, 40];
// const index = numbers.findIndex(n=>n===999);
// console.log(index);

// const findIndex = products.findIndex(n=>n.name === "Coffee Mug");
// console.log(findIndex);
// const findItemIndex = products.findIndex(n=>n.name==="Rocket");
// console.log(findItemIndex);



// const costMoreThanOne = products.some(item=>item.price> 1000);
// console.log(costMoreThanOne);
// const inStockCurrently = products.every(item=>item.inStock);
// console.log(inStockCurrently);

// const ele = products.filter(item=>item.category === "Electronics" 
//   && item.inStock).sort((a,b)=>(a.price - b.price))
//   .map(item=>`${item.name} -$${item.price}`);
//   console.log(ele);

//   const allaAffodable = products.every(item=>item.price > 200);
//   console.log(allaAffodable);
//   const somItems = products.some(item=>item.price < 35);
//   console.log(somItems);

