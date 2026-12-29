import React, { useState, useEffect } from 'react'
import "./style40.css";
import "./style40H.css";
import Card40 from './Card40'
import Header40 from './Header40';
import Footer40 from './Footer40';

const App40 = () => {
  const[products, setProducts] = useState([]);
  const[loading, setLoading] = useState(true);
  const[error, setError] = useState(null);
  const[search, setSearch] = useState("");
  const[priceFilter, setPriceFilter] = useState("all");

    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then(res=>res.json())
        .then(data=>{setProducts(data.products);
            setLoading(false);
        })
        .catch(err=>{setError(err.message);
            setLoading(false);
        })
    },[]);

    const remov = (id)=>setProducts(products.filter(item=> item.id !== id));

    const visibleProducts = products.filter(item=>{
        const matchesSearsh = item.title.toLowerCase().includes(search.toLowerCase());
        return  matchesSearsh;
});
  return (
    <div>
        <div>
            <Header40 shop="MY SHOP"/>
        </div>
          <div className='search'>


            <input type="text"
            placeholder="Search Product"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            className='input'
            
            />


          </div>
        <div className='app'>
            {loading && (<h2>Loading...</h2>)}
            {error && (<h2>Faild...{error}</h2>)}
          {visibleProducts.map(item=>
            <Card40
                    key={item.id}
                    img={item.thumbnail}
            >


                <div>
                   
                    <h2>{item.title}</h2>
                    <h2> $ {item.price}</h2>
                     <button onClick={()=>remov(item.id)}>Remov</button>
                </div>
            </Card40>
          )}

        </div>

        <div>
            <Footer40 foo="MY FOOTER"/>
        </div>
    </div>
  )
}

export default App40