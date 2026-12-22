import React from 'react'

const Header35 = ({shop}) => {
  return (
    <div className='header'>
        <div><h1>{shop}</h1></div>
        <div>
            <ul className="list">
                <li><a href="#">Home</a></li>
                <li><a href="#">Products</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">About</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Header35