import React from 'react'

const Header31 = ({title}) => {
  return (
    <div className='header'>
       <h1 className='h1'>{title}</h1> 
       <div>
        <ul className='list'>
            <li><a href="#">Home</a></li>
            <li><a href="#">Pages</a></li>
            <li><a href="#">Products</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
       </div>
    </div>
  )
}

export default Header31