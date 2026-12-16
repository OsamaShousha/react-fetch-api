import React from 'react'

const Footer = ({foot}) => {
  return (
    <div className="header">
      <h3 className='h1'>{foot}</h3>

      <div >
        <ul className='list'>
          <li><a href="#">Home</a></li>
          <li><a href="#">Pages</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Contact US</a></li>
        </ul>
      </div>
        <p>© 2026 My Shop</p>
    </div>
  )
}

export default Footer