import React from 'react'

const Header39 = ({shop}) => {
  return (
    <div className='header'>
        <div><h1>{shop}</h1></div>
        <div>
            <ul className="list">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#pages">Pages</a></li>
            </ul>
        </div>

    </div>
  )
}

export default Header39