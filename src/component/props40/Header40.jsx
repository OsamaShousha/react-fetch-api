import React from 'react'

const Header40 = ({shop}) => {
  return (
    <div className='header'>
        <div><h1>{shop}</h1></div>
        <div>
            <ul className="list">
                <li id="home"><a href="home">Home</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Pages</a></li>
                
            </ul>
        </div>
    </div>
  )
}

export default Header40