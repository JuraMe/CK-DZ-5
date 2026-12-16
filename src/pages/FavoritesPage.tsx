import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList'
import type { Product } from '../types'

interface FavoritesPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({ products, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <section aria-labelledby="favorites-heading">
      <h1 id="favorites-heading" className="text-2xl font-bold sm:text-3xl">Избранное</h1>
      <p className="mt-2 text-slate-600">Избранное хранится только до перезагрузки страницы.</p>

      <div className="mt-6">
        <ProductList
          products={favoriteProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          emptyText="В избранном пока ничего нет"
        />
      </div>

      {favoriteProducts.length === 0 && (
        <Link className="mt-4 inline-block font-medium text-blue-700 underline hover:text-blue-900" to="/">
          Перейти в каталог
        </Link>
      )}
    </section>
  )
}
