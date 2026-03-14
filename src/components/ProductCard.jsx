import { useShop } from '../context/ShopContext'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, isInCart } = useShop()
  const wishlisted = isWishlisted(product.id)
  const inCart = isInCart(product.id)

  return (
    <div className="product-card">
      <div className="product-img-wrap">
        <img src={product.image} alt={product.name} className="product-img" loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          className={`wish-btn ${wishlisted ? 'active' : ''}`}
          onClick={() => toggleWishlist(product)}
          title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {wishlisted ? '♥' : '♡'}
        </button>
      </div>
      <div className="product-info">
        <div className="product-cat">{product.category}</div>
        <div className="product-name">{product.name}</div>
        <div className="product-desc">{product.description}</div>
        <div className="product-footer">
          <div className="product-price">₹{product.price.toLocaleString()}</div>
          <div className="product-rating">
            <span className="star">★</span> {product.rating} <span className="review-count">({product.reviews})</span>
          </div>
        </div>
        <button
          className={`add-cart-btn ${inCart ? 'in-cart' : ''}`}
          onClick={() => addToCart(product)}
        >
          {inCart ? '✓ Added to Cart' : '+ Add to Cart'}
        </button>
      </div>
    </div>
  )
}