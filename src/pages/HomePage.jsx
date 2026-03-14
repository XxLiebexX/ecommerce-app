import { useState } from 'react'
import { products, categories } from '../data/products'
import ProductList from '../components/ProductList'
import './HomePage.css'

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')

  let filtered = products.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  if (sort === 'price-asc')  filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price)
  if (sort === 'rating')     filtered = [...filtered].sort((a, b) => b.rating - a.rating)

  return (
    <div className="home-page">
      <div className="hero">
        <div className="hero-tag">New Collection · 2025</div>
        <h1 className="hero-title">Thoughtfully<br />Crafted Goods</h1>
        <p className="hero-sub">Sustainable, minimal, and made to last.</p>
      </div>

      <div className="toolbar">
        <div className="cat-pills">
          {categories.map(c => (
            <button
              key={c}
              className={`cat-pill ${activeCategory === c ? 'active' : ''}`}
              onClick={() => setActiveCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="toolbar-right">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
          <select value={sort} onChange={e => setSort(e.target.value)} className="sort-select">
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="results-count">{filtered.length} products</div>
      <ProductList products={filtered} />
    </div>
  )
}