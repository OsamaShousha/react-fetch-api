import React from 'react'

const Header27 = ({title}) => {
  return (
    <div  className='parenList'>
         <div ><h1>{title}</h1></div>
            <ul className='list'>
              <li><a href="#">Home</a></li>
              <li><a href="#">Pages</a></li>
              <li><a href="#">About</a></li>
             
              
            </ul>
    </div>
  )
}

export default Header27