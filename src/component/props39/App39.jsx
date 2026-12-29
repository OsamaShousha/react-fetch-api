import React, { useEffect, useState } from "react";
import Card39 from "./Card39";
import Header39 from "./Header39";
import Footer39 from "./Footer39";
import "./style39.css";
import './style39H.css';

const App39 = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searsh, setSearsh] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");



  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const remov = (id) => {
    setProducts(products.filter((item) => item.id !== id));

 
  };

     const visibleProducts = products.filter(item=>{
        const matchesSearsh = item.title.toLowerCase()
        .includes(searsh.toLowerCase());
              return matchesSearsh;
        // if(priceFilter === "under50")return matchesSearsh && item.price < 50;
        // if(priceFilter === "over50")return matchesSearsh && item.price >= 50;
      
    });

  return (
    <div>
      <div>
            <Header39 shop="MY SHOP"/>
      </div>

      <div className="control">
       <input type="text"
       placeholder="Search Products..."
       value={searsh}
       onChange={(e)=>setSearsh(e.target.value)}
       className="input"/>


      </div>

      <div className="app">
        {loading && <h2>Loading Products...</h2>}
        {error && <h2>Faled to load: {error}</h2>}
        {visibleProducts.map(item => 
          <Card39 key={item.id} img={item.thumbnail}>
            <h3>{item.title}</h3>
            <h3>$ {item.price}</h3>

            <div className="buttonA">
              <button className="btnA" onClick={() => remov(item.id)}>Remove</button>
            </div>
          </Card39>
        )}
      </div>

      <div>
        <Footer39 foo="MY FOOTER"/>
      </div>
    </div>
  );
};

export default App39;
