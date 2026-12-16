import React from 'react'

const Header28 = ({title}) => {
  return (
    <div className='header'>
        <h1 className='h1'>{title}</h1>
        <ul className='list'>
            <li><a href="#">Home</a></li>
            <li><a href="#">Products</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
    </div>
  )
}

export default Header28