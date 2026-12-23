import React from 'react'

import "./Product.css"

function Product() {
  return (
    <div className='product-card'>
      <img className='product-img' src="https://i.pinimg.com/736x/29/e9/53/29e953d788bda6dd4a629b836280320b.jpg" alt="gucci heels" />
      <h2 className='product-name'>Luxury Gucci Heels </h2>
      <h4 className='product-price'>₹35,799</h4>
      <p className='product-descripion'>Elegance never goes out of style! 🥀✨ These stunning black patent Gucci-inspired heels with golden detailing bring the perfect touch of luxury, sophistication, and timeless fashion.
        Perfect for anyone who loves classy designer accessories, luxury aesthetics, and Pinterest-worthy fashion inspiration.
        A little luxury, a lot of elegance! 🖤
        Save this for your dream fashion collection! 👠🎀</p>
      <h3 className='product-rating'>⭐⭐⭐⭐⭐</h3>
    </div>
  )
}

export default Product