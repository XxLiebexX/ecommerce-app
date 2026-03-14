import { useShop } from '../context/ShopContext'
import './WishlistPage.css'

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart, isInCart, setPage } = useShop()

  if (wishlist.length === 0) return (
    <div className="empty-page">
      <div className="empty-icon">♡</div>
      <div className="empty-title">Your wishlist is empty</div>
      <p>Save items you love for later</p>
      <button className="back-btn" onClick={() => setPage('home')}>Explore Products</button>
    </div>
  )

  return (
    <div className="wishlist-page">
      <div className="page-header">
        <h2 className="page-title">Wishlist</h2>
        <span className="page-count">{wishlist.length} saved item{wishlist.length !== 1 ? 's' : ''}</span>
      </div>

      <div className="wishlist-grid">
        {wishlist.map(item => (
          <div className="wish-card" key={item.id}>
            <div className="wish-img-wrap">
              <img src={item.image} alt={item.name} className="wish-img" />
              <button className="unwish-btn" onClick={() => toggleWishlist(item)} title="Remove from wishlist">♥</button>
            </div>
            <div className="wish-info">
              <div className="wish-cat">{item.category}</div>
              <div className="wish-name">{item.name}</div>
              <div className="wish-price">₹{item.price.toLocaleString()}</div>
              <button
                className={`wish-cart-btn ${isInCart(item.id) ? 'in-cart' : ''}`}
                onClick={() => addToCart(item)}
              >
                {isInCart(item.id) ? '✓ In Cart' : '+ Add to Cart'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}