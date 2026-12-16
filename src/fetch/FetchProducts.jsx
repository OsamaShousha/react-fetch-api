import React, { useEffect, useState } from 'react'

const FetchProducts = () => {

    const[products, setProducts] = useState([]);
    const[loading, setLoading] = useState(false);
    useEffect(()=>{
        const fecting = async ()=>{
           try{
                  setLoading(true);
                  const fetchingData = await fetch("https://dummyjson.com/products");
                  const converting = await fetchingData.json()
                  setProducts(converting.products)

           }catch(error){
           console.log("Erroe Message", error)
           }finally{
            setLoading(false)
           }
        }
        fecting();
    },[])
  return (
    <div>
        <div style={{padding:"20px"}}>
            <h1>Products:{products.length}</h1>
            {loading ? (<p>Products are loading...</p>)
            :(  <ol>
                {products.map((item)=>(
                   <li key={item.id}>
                     <strong>{item.title} - ${item.price}</strong>

                    </li>
                 ))}
            </ol>
            )}
          

        </div>
    </div>
  )
}

export default FetchProducts