import ProductCard from './ProductCard'
import './ProductList.css'

export default function ProductList({ products }) {
  if (products.length === 0) return (
    <div className="no-products">
      <div className="no-icon">🌿</div>
      <div className="no-title">Nothing here</div>
      <p>Try a different category</p>
    </div>
  )

  return (
    <div className="product-grid">
      {products.map((p, i) => (
        <div key={p.id} style={{ animationDelay: `${i * 0.06}s` }}>
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  )
}