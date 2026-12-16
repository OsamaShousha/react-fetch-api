import React from 'react'

const Header32 = ({myShop}) => {
  return (
    <div className='header'>
    <div className='shop'><h1>{myShop}</h1></div>
    <div>

        <ul className='list'>
            <li><a href="#">Home</a></li>
            <li><a href="#">Products</a></li>
            <li><a href="#">Pages</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
    </div>
    </div>
  )
}

export default Header32