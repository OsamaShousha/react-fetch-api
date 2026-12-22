import { useEffect, useState } from 'react'
import Card33 from "./Card33"
import './style33.css'

const App33 = () => {
 const [products, setProducts] = useState([])
 const [loading, setLoading] = useState(true)
 const [error, setError] = useState(null)
 const [selectedCategory, setSelectedCategory] = useState('all')

 useEffect(() => {
    const controller = new AbortController()

    const loadProducts = async () => {
        try {
            const response = await fetch("https://dummyjson.com/products", {
                signal: controller.signal,
            })
            if (!response.ok) {
                throw new Error(`Unable to load products (${response.status})`)
            }

            const data = await response.json()
            setProducts(data.products)
        } catch (err) {
            if (!controller.signal.aborted) {
                setError(err.message)
            }
        } finally {
            if (!controller.signal.aborted) {
                setLoading(false)
            }
        }
    }

    loadProducts()
    return () => controller.abort()
 }, [])

 const categories = [...new Set(products.map(product => product.category))]
 const visibleProducts = selectedCategory === 'all'
    ? products
    : products.filter(product => product.category === selectedCategory)

  return (
    <div className="file-browser">
        <aside className="folder-sidebar" aria-label="Product folders">
            <p className="sidebar-label">Folders</p>
            <nav className="folder-list">
                <button
                    className={`folder-button${selectedCategory === 'all' ? ' is-selected' : ''}`}
                    onClick={() => setSelectedCategory('all')}
                    aria-current={selectedCategory === 'all' ? 'page' : undefined}
                >
                    <span className="folder-icon" aria-hidden="true" />
                    All products
                </button>
                {categories.map(category => (
                    <button
                        key={category}
                        className={`folder-button${selectedCategory === category ? ' is-selected' : ''}`}
                        onClick={() => setSelectedCategory(category)}
                        aria-current={selectedCategory === category ? 'page' : undefined}
                    >
                        <span className="folder-icon" aria-hidden="true" />
                        {category}
                    </button>
                ))}
            </nav>
        </aside>

        <main className="file-content">
            <header className="content-header">
                <p className="sidebar-label">Files</p>
                <h1>{selectedCategory === 'all' ? 'All products' : selectedCategory}</h1>
                {!loading && !error && (
                    <p className="file-count">{visibleProducts.length} products</p>
                )}
            </header>

            {loading && <p className="status-message">Loading products…</p>}
            {error && <p className="status-message error-message">Could not load products: {error}</p>}
            {!loading && !error && visibleProducts.length === 0 && (
                <p className="status-message">No products in this folder.</p>
            )}
            {!loading && !error && visibleProducts.length > 0 && (
                <div className="product-grid">
                    {visibleProducts.map(item => (
                        <Card33
                            key={item.id}
                            img={item.thumbnail}
                            title={item.title}
                            price={item.price}
                        />
                    ))}
                </div>
            )}
        </main>
    </div>
  )
}

export default App33