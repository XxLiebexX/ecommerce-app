import { ShopProvider, useShop } from './context/ShopContext'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import CartPage from './pages/CartPage'
import WishlistPage from './pages/WishlistPage'
import ProfilePage from './pages/ProfilePage'
import './App.css'

function AppInner() {
  const { page } = useShop()
  return (
    <div className="app-wrap">
      <Navbar />
      <main className="main-content">
        {page === 'home'     && <HomePage />}
        {page === 'cart'     && <CartPage />}
        {page === 'wishlist' && <WishlistPage />}
        {page === 'profile'  && <ProfilePage />}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <ShopProvider>
      <AppInner />
    </ShopProvider>
  )
}