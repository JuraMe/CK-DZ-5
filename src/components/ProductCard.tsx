import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold break-words text-slate-900">{product.title}</h3>
      <p className="mt-2 text-sm text-slate-600">
        Категория: <span className="font-medium text-slate-800">{product.category}</span>
      </p>
      <p className="mt-1 text-sm text-slate-600">
        Цена: <span className="text-base font-semibold text-slate-900">{product.price}</span>
      </p>
    </article>
  )
}
