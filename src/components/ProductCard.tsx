import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold break-words text-slate-900">{product.title}</h3>
      <p className="mt-2 text-sm text-slate-600">
        Категория: <span className="font-medium text-slate-800">{product.category}</span>
      </p>
      <p className="mt-1 text-sm text-slate-600">
        Цена: <span className="text-base font-semibold text-slate-900">{product.price}</span>
      </p>

      <div className="mt-auto grid grid-cols-1 gap-2 pt-4">
        <Link
          className="rounded-lg border border-blue-700 px-3 py-2 text-center text-sm font-medium text-blue-700 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-300"
          to={`/products/${product.id}`}
        >
          Подробнее<span className="sr-only"> о товаре {product.title}</span>
        </Link>
        <button
          className={isFavorite
            ? 'rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-center text-sm font-medium text-rose-700 hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-300'
            : 'rounded-lg border border-slate-300 bg-white px-3 py-2 text-center text-sm font-medium text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-300'}
          type="button"
          onClick={() => onToggleFavorite(product.id)}
        >
          <span aria-hidden="true">{isFavorite ? '♥ ' : '♡ '}</span>
          {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
      </div>
    </article>
  )
}
