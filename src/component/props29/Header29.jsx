import React from 'react'

const Header29 = ({shop}) => {
  return (
    <div className='header'>
        <div><h1 className='h'>{shop}</h1></div>
        <div>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Products</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Conatct</a></li>
            </ul>
        </div>
    
    </div>
  )
}

export default Header29