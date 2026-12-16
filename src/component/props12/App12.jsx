import React, { useEffect , useState} from 'react'
import Card12 from './Card12'


const App12 = () => {
   const[products, setProducts] = useState([]);
   const[loading, setLoading] = useState(true);
   const[error,setError] = useState(null);

   useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then(res=>res.json())
        .then(data=>{
            setProducts(data.products);
            setLoading(false);
        })
        .catch(err=>{
            setError(err.message);
            setLoading(false);
        })
   },[]);
    const onBuy=()=>alert("Hello from App12");
  return (
    <div style={{
        display:"flex",
        flexDirection:"row",
        flexWrap:"wrap",
        gap:"20px",
        
    }}>
        {loading && <h2>Loading...</h2>}
        {error && <h2>Falied to load</h2>}

        {products.map(item=>
           <Card12
             key={item.id}
             img = {item.thumbnail}>
             <h3>{item.title}</h3>
             <h3>{item.price}</h3>
             <button onClick={onBuy}>+</button>
           

           </Card12>
        )}
    </div>
  )
}

export default App12