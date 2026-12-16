import React from 'react'

const Header21 = ({title}) => {
  return (
    <div className = "title">
       <h1>{title}</h1> 
        <div>
            <ul className="list">
                <li><a href="#">Home</a></li>
                <li><a href="#">Pages</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Contact</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Header21