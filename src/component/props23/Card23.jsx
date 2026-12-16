import React from 'react'

const Card23 = ({img, children}) => {
  return (
    <div className="card">

        {img && (<img
                   className="bild"
                   src={img}/>)}{children}
    </div>
  )
}

export default Card23