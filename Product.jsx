
import { useState } from 'react'
import "./Product.css"

function ProductCard({ product }) {

    const [inStock, setInStock] = useState(product.available)

    return (
        <div className="product-card">

            <div className="product-image">
                <span>{product.icon}</span>
            </div>

            <div className="product-details">

                <span className="product-category">
                    {product.category}
                </span>

                <h2>{product.name}</h2>

                <p className="product-description">
                    {product.description}
                </p>

                <h3 className="product-price">
                    ₹{product.price}
                </h3>

                <div className="product-status">
                    {inStock ? (
                        <span className="in-stock">
                            ✓ In Stock
                        </span>
                    ) : (
                        <span className="out-stock">
                            ✕ Out of Stock
                        </span>
                    )}
                </div>

                <div className="delivery-info">
                    {product.price > 500 && (
                        <span>🚚 Free Delivery Available</span>
                    )}
                </div>

                <button
                    className="product-btn"
                    onClick={() => setInStock(!inStock)}
                >
                    Change Availability
                </button>

            </div>

        </div>
    )
}

function Product({ products }) {

    return (
        <section className="product-section">

            <div className="section-heading">
                <span>OUR COLLECTION</span>
                <h1>Product Availability</h1>
                <p>Explore our products and check their availability.</p>
            </div>

            <div className="product-grid">

                {products.map((item) => (
                    <ProductCard
                        key={item.id}
                        product={item}
                    />
                ))}

            </div>

        </section>
    )
}

export default Product
