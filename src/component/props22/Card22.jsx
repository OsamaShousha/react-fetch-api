import React from 'react'

const Card22 = ({img, children}) => {
  return (
    <div className="card">
        {img && (<img
                   src={img}
                   className="bild"
                    />)}
                    {children}
    </div>
  )
}

export default Card22