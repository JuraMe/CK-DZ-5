import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10">
      <p className="text-5xl font-bold text-slate-300" aria-hidden="true">404</p>
      <h1 className="mt-2 text-2xl font-bold">Маршрут не найден</h1>
      <p className="mt-2 text-slate-600">Такой страницы нет. Проверьте адрес или вернитесь в каталог.</p>
      <Link className="mt-4 inline-block font-medium text-blue-700 underline hover:text-blue-900" to="/">
        Перейти в каталог
      </Link>
    </section>
  )
}
