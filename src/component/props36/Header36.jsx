import React from 'react'

const Header36 = ({shop}) => {
  return (
    <div className='header'>
        <div ><h1>{shop}</h1></div>
        <div>
            <ul className='list'>
                <li><a href="#">Home</a></li>
                <li><a href="#">products</a></li>
                <li><a href="#">pages</a></li>
                <li><a href="#">Conatct</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Header36