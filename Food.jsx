
import './Food.css'
import { useState } from 'react'

function Food({ name, img, price, rating, category }) {

  const [count, setCount] = useState(0)

  const [cartCount, setCartCount] = useState(0)

  const total = price * count

  const discount = total >= 500
    ? total * 0.5
    : total >= 200
      ? 75
      : 0

  const finalPrice = total - discount

  const increase = () => {
    setCount(count + 1)
  }

  const decrease = () => {
    if (count > 0) {
      setCount(count - 1)
    }
  }

  const addToCart = () => {
    setCartCount(cartCount + count)
    alert(name + " added to cart successfully! 🛒")
  }

  return (

    <div className="food-card">

      <div className="image-container">

        <img
          src={img}
          alt={name}
          className="food-image"
        />

        {total >= 500 && (
          <span className="food-offer">
            50% OFF
          </span>
        )}

      </div>

      <div className="food-content">

        <div className="category-row">
          <span className="category">{category}</span>
          <span className="rating">⭐ {rating}</span>
        </div>

        <h2>{name}</h2>

        <h3 className="food-price">₹{price}</h3>

        <div className="quantity">

          <button
            onClick={decrease}
            disabled={count === 0}
          >
            −
          </button>

          <span>{count}</span>

          <button onClick={increase}>
            +
          </button>

        </div>

        <button
          className="add-btn"
          onClick={addToCart}
          disabled={count === 0}
        >
          🛒 Add to Cart
        </button>

        {count > 0 && (

          <div className="bill">

            <p>Total: ₹{total}</p>

            <p>Discount: ₹{discount}</p>

            <h4>Final Price: ₹{finalPrice}</h4>

          </div>

        )}

        {total >= 200 && total < 500 && (
          <p className="discount-message">
            🎉 You saved ₹75!
          </p>
        )}

        {total >= 500 && (
          <p className="discount-message">
            🔥 Congratulations! 50% OFF
          </p>
        )}

        {total >= 100 && (
          <p className="delivery-message">
            🚚 Free Delivery Available
          </p>
        )}

        {cartCount > 0 && (
          <p className="cart-message">
            🛍️ Added items: {cartCount}
          </p>
        )}

      </div>

    </div>

  )
}

export default Food
