const Card33 = ({ img, title, price }) => {
  return (
    <article className="product-card">
      {img && <img className="product-image" src={img} alt={title} />}
      <div className="product-details">
        <p className="file-name">
          <span className="file-icon" aria-hidden="true" />
          {title}
        </p>
        <p className="product-price">${price}</p>
      </div>
    </article>
  )
}

export default Card33