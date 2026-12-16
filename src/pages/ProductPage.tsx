import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

interface ProductPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({ products, status, favoriteIds, onToggleFavorite }: ProductPageProps) {
  const { id } = useParams()

  if (status !== 'ready') {
    return <RequestState status={status} />
  }

  const product = products.find((item) => String(item.id) === id)

  if (!product) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold">Товар не найден</h1>
        <p className="mt-2 text-slate-600">В каталоге нет товара с таким адресом.</p>
        <Link className="mt-4 inline-block font-medium text-blue-700 underline hover:text-blue-900" to="/">
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <Link className="text-sm font-medium text-blue-700 underline hover:text-blue-900" to="/">
        ← Вернуться в каталог
      </Link>
      <h1 className="mt-4 text-2xl font-bold break-words sm:text-3xl">{product.title}</h1>

      <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-slate-50 p-4">
          <dt className="text-sm text-slate-600">Категория</dt>
          <dd className="mt-1 text-lg font-medium break-words">{product.category}</dd>
        </div>
        <div className="rounded-lg bg-slate-50 p-4">
          <dt className="text-sm text-slate-600">Цена</dt>
          <dd className="mt-1 text-lg font-semibold">{product.price}</dd>
        </div>
      </dl>

      <button
        className={isFavorite
          ? 'mt-6 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 font-medium text-rose-700 hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-300'
          : 'mt-6 rounded-lg bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-300'}
        type="button"
        onClick={() => onToggleFavorite(product.id)}
      >
        <span aria-hidden="true">{isFavorite ? '♥ ' : '♡ '}</span>
        {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
      </button>
    </article>
  )
}
