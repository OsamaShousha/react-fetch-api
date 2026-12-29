import React from 'react'


const Header38 = ({shop}) => {
  return (
    <div className='header'>
        <div className="headerShop"><h1>{shop}</h1></div>
        <div className="headerUL">
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Pages</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Contact</a></li>
             
            </ul>
        </div>
    </div>
  )
}

export default Header38