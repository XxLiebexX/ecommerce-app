import { useShop } from '../context/ShopContext'
import './Navbar.css'

export default function Navbar() {
  const { page, setPage, cartCount, wishlist } = useShop()

  const links = [
    { key: 'home',     label: 'Shop' },
    { key: 'wishlist', label: 'Wishlist' },
    { key: 'cart',     label: 'Cart' },
    { key: 'profile',  label: 'Profile' },
  ]

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="brand" onClick={() => setPage('home')}>
          <span className="brand-leaf">✦</span> Serene
        </div>
        <div className="nav-links">
          {links.map(l => (
            <button
              key={l.key}
              className={`nav-btn ${page === l.key ? 'active' : ''}`}
              onClick={() => setPage(l.key)}
            >
              {l.label}
              {l.key === 'cart' && cartCount > 0 && (
                <span className="badge">{cartCount}</span>
              )}
              {l.key === 'wishlist' && wishlist.length > 0 && (
                <span className="badge wish-badge">{wishlist.length}</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}