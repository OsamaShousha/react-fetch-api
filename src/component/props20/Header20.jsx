import React from 'react'
import "./style.css";


const Header20 = ({title}) => {

    
  return (
    <header className='header'>
      <div>  <h1>{title}</h1></div>
      
        <ul className='list'>
          <li><a href="#">Home</a></li>
          <li><a href="#">Pages</a></li>
          <li><a href="#">Contact</a></li>
          <li><a href="#">About</a></li>
        </ul>
    </header>
  )
}

export default Header20