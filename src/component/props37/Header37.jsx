import React from 'react'
// import './style37.css'

const Header37 = ({shop}) => {
  return (
    <div className='header'>
        <div><h1 className='h1'>{shop}</h1></div>
        <div className='list'>
            <ul >
                <li><a href="#">Home</a></li>
                <li><a href="#">Products</a></li>
                <li><a href="#">Pages</a></li>
                <li><a href="#">About</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Header37