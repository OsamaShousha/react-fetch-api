import React, { useEffect , useState} from 'react'
import Card24 from './Card24';
import "./style24.css";
import Header24 from './Header24';
import Footer24 from './Footer24';

const App24 = () => {
  const[products, setProducts] = useState([]);
  const[loading,setLoading] = useState(true);
  const[error,setError] = useState(null);

  useEffect(()=>{
           fetch("https://dummyjson.com/products")
           .then(res=>res.json())
           .then(data=>{setProducts(data.products);
                 setLoading(false)
           })

           .catch(err=>{setError(err.message);
            setLoading(false);
           })
  },[]);


  return (
   <>
     <Header24
            title="MY Shop"
          />
      <div  className='app'>
        {loading && <h2>Loading products...</h2>}
{error && <h2>Failed to load: {error}</h2>}

        {products.map(item=>
            <Card24
                 key={item.id}
                 img={item.thumbnail}
                 
                 >

                <h3>{item.title}</h3>
                <h3>$ {item.price}</h3>
            </Card24>
        )}
   
    </div>
    <Footer24/>
   </>
  )
}

export default App24