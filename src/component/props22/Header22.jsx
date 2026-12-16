import React from 'react'

const Headder22 = ({title}) => {
  return (
    <div className ="header">
        <h1 className="h1">{title}</h1>
        <div>
           <ul className = "list">
           <li><a href="#">Home</a></li>
           <li><a href="#">Pages</a></li>
           <li><a href="#">About</a></li>
           <li><a href="#">Contact US</a></li>
        </ul>
        </div>
    </div>
  )
}

export default Headder22