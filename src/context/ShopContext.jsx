import { createContext, useContext, useState, useEffect } from 'react'

const ShopContext = createContext(null)

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sc-cart') || '[]') }
    catch { return [] }
  })
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sc-wish') || '[]') }
    catch { return [] }
  })
  const [page, setPage] = useState('home')
  const [profile, setProfile] = useState(() => {
  try {
    const stored = JSON.parse(localStorage.getItem('sc-profile'))
    return stored || {
      name: 'Yuvraj Singh',
      email: 'yuvraj@example.com',
      phone: '+91 98765 43210',
      address: 'Delhi, India',
      avatar: 'YS',
    }
  } catch {
    return {
      name: 'Yuvraj Singh',
      email: 'yuvraj@example.com',
      phone: '+91 98765 43210',
      address: 'Delhi, India',
      avatar: 'YS',
    }
  }
})

  useEffect(() => { localStorage.setItem('sc-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('sc-wish', JSON.stringify(wishlist)) }, [wishlist])
  useEffect(() => { localStorage.setItem('sc-profile', JSON.stringify(profile)) }, [profile])

  function addToCart(product) {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id)
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  function updateQty(id, qty) {
    if (qty < 1) return removeFromCart(id)
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i))
  }

  function toggleWishlist(product) {
    setWishlist(prev =>
      prev.find(i => i.id === product.id)
        ? prev.filter(i => i.id !== product.id)
        : [...prev, product]
    )
  }

  function isWishlisted(id) { return wishlist.some(i => i.id === id) }
  function isInCart(id) { return cart.some(i => i.id === id) }

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <ShopContext.Provider value={{
      cart, wishlist, page, setPage, profile, setProfile,
      addToCart, removeFromCart, updateQty,
      toggleWishlist, isWishlisted, isInCart,
      cartTotal, cartCount,
    }}>
      {children}
    </ShopContext.Provider>
  )
}

export function useShop() { return useContext(ShopContext) }