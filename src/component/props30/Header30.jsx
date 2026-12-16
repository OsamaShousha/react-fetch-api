import React from 'react'

const Header30 = ({header}) => {
  return (
    <div className='header'>
        <div><h1 className='h1'>{header}</h1></div>
        <div>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Pages</a></li>
                <li><a href="#">Contact</a></li>
            </ul>
        </div>

    </div>
  )
}

export default Header30