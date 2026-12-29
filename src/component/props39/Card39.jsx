import React, { useState } from "react";

const Card39 = ({ img, children }) => {
  const [count, setCount] = useState(0);
  return (
    <div className="card">
      {img && <img className="img" src={img} alt="products" />}

      {children}

      <div className="btnC">
        <button className="btn" onClick={() => setCount(count + 1)}>+</button>
        <h1>{count}</h1>
        <button className="btn" onClick={() => setCount(count - 1)} disabled={count === 0}>
          -
        </button>
      </div>
    </div>
  );
};

export default Card39;
