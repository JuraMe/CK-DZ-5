import { useEffect, useState } from 'react'
import ProductList from './components/ProductList'
import RequestState from './components/RequestState'
import SearchForm from './components/SearchForm'
import type { Product } from './types'
import type { LoadStatus, ProductsResponse } from './types'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [query, setQuery] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadProducts() {
      try {
        const response = await fetch(PRODUCTS_URL)
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        const data: ProductsResponse = await response.json()
        if (!ignore) {
          setProducts(data.products)
          setStatus('ready')
        }
      } catch {
        if (!ignore) {
          setStatus('error')
        }
      }
    }

    void loadProducts()

    return () => {
      ignore = true
    }
  }, [])

  const normalizedQuery = query.toLowerCase()
  const visibleProducts = products.filter((product) => product.title.toLowerCase().includes(normalizedQuery))

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <h1 className="text-xl font-bold sm:text-2xl">Каталог товаров</h1>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <p className="text-slate-600">Товары из DummyJSON: название, категория и цена. Поиск работает по названию.</p>

        <div className="mt-4">
          <SearchForm onSearch={setQuery} onReset={() => setQuery('')} />
        </div>

        <div className="mt-6">
          {status === 'ready' ? (
            <>
              {visibleProducts.length > 0 && (
                <p className="mb-4 text-sm text-slate-600">
                  {query ? `По запросу «${query}» найдено: ${visibleProducts.length}` : `Всего товаров: ${visibleProducts.length}`}
                </p>
              )}
              <ProductList products={visibleProducts} emptyText="Ничего не найдено" />
            </>
          ) : (
            <RequestState status={status} />
          )}
        </div>
      </main>
    </div>
  )
}
