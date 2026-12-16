import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { LoadStatus, Product } from '../types'

interface CatalogPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({ products, status, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [query, setQuery] = useState('')

  const normalizedQuery = query.toLowerCase()
  const visibleProducts = products.filter((product) => product.title.toLowerCase().includes(normalizedQuery))

  return (
    <section aria-labelledby="catalog-heading">
      <h1 id="catalog-heading" className="text-2xl font-bold sm:text-3xl">Каталог</h1>
      <p className="mt-2 text-slate-600">Товары из DummyJSON: название, категория и цена. Поиск работает по названию.</p>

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
            <ProductList
              products={visibleProducts}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
              emptyText="Ничего не найдено"
            />
          </>
        ) : (
          <RequestState status={status} />
        )}
      </div>
    </section>
  )
}
