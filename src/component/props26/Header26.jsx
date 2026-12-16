import React from 'react'

const Header26 = ({title}) => {
  return (
    <div className='parent'>
        <h1 className='h1'>{title}</h1>

        <div className='parenList'>
            <ul className='list'>
              <li><a href="#">Home</a></li>
              <li><a href="#">Pages</a></li>
              <li><a href="#">About</a></li>
             
              
            </ul>
        </div>
    </div>
  )
}

export default Header26