import { useShop } from '../context/ShopContext'
import './CartPage.css'

export default function CartPage() {
  const { cart, removeFromCart, updateQty, cartTotal, setPage } = useShop()

  if (cart.length === 0) return (
    <div className="empty-page">
      <div className="empty-icon">🛒</div>
      <div className="empty-title">Your cart is empty</div>
      <p>Add some beautiful things to your cart</p>
      <button className="back-btn" onClick={() => setPage('home')}>Continue Shopping</button>
    </div>
  )

  return (
    <div className="cart-page">
      <div className="page-header">
        <h2 className="page-title">Your Cart</h2>
        <span className="page-count">{cart.length} item{cart.length !== 1 ? 's' : ''}</span>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} className="cart-img" />
              <div className="cart-item-info">
                <div className="cart-item-cat">{item.category}</div>
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">₹{(item.price * item.qty).toLocaleString()}</div>
              </div>
              <div className="cart-item-actions">
                <div className="qty-control">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="summary-title">Order Summary</div>
          <div className="summary-row"><span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
          <div className="summary-row"><span>Shipping</span><span className="free">Free</span></div>
          <div className="summary-row total"><span>Total</span><span>₹{cartTotal.toLocaleString()}</span></div>
          <button className="checkout-btn">Proceed to Checkout</button>
          <button className="continue-btn" onClick={() => setPage('home')}>Continue Shopping</button>
        </div>
      </div>
    </div>
  )
}