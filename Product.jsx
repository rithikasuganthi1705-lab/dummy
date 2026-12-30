
import React from 'react'
import './Product.css'

function Product({ item }) {

  return (

    <div className="product">

      <img src={item.thumbnail} alt={item.title} />

      <h3>{item.title}</h3>

      <p className="price">${item.price}</p>

      <p>⭐ {item.rating} / 5</p>

      <button
        onClick={() => alert(item.title + " added to Cart 🛒")}
      >
        Add to Cart
      </button>

    </div>

  )
}

export default Product
