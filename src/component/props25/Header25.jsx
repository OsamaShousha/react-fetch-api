import React from 'react'

const Header25 = ({title}) => {
  return (
    <div className='header'>
        <div
        className='title'
        > <h1>{title}</h1>
        </div>


       <div>

        <ul className='list'>
            <li><a href="#">Home</a></li>
            <li><a href="#">Pages</a></li>
            <li><a href="#">Conatct</a></li>
            <li><a href="#">About</a></li>
        </ul>
       </div>

        
    </div>
  )
}

export default Header25