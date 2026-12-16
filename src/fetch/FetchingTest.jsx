
import React, { useState , useEffect} from 'react'

const FetchingTest = () => {
const [products, setProducts] = useState([]);
const[loading, setLoading] = useState(false);

useEffect(()=>{
   const fetchingData = async () =>{
     try{
         setLoading(true);
         const fetching = await fetch("https://dummyjson.com/products");
         const convertingData = await fetching.json()
         setProducts(convertingData.products)
     }catch(error){
           console.log("Error fetching Products", error)
     }finally{
        setLoading(false);
     }
   }
   fetchingData();
}, []);




  return (
    <div>
        <div style={{padding:"20px"}}>
            <h1>products: ({products.length})</h1>
            {loading ? ( <p>Loading products from server...</p>)
            :
            (
                <ol>
                   {products.map((item)=>{
                   return <li key={item.id}>
                        <strong>{item.title} - ${item.price}</strong>
                    </li>
                   })}
                </ol>
            )}
           
            

        </div>
    </div>
  )
}

export default FetchingTest