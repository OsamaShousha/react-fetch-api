import React from 'react'

const Header34 = ({shop}) => {
  return (
    <div className='header'>
        <div><h1 className='h1'>{shop}</h1></div>
        <div>

            <ul className='list'>
                <li><a href="#">Home</a></li>
                <li><a href="#">Pages</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Contact</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Header34