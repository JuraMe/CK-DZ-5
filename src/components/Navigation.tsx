import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <nav aria-label="Основная навигация">
      <ul className="flex items-center gap-2">
        <li>
          <NavLink
            className={({ isActive }) => isActive
              ? 'inline-flex items-center rounded-lg bg-blue-700 px-3 py-2 text-sm font-medium text-white'
              : 'inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100'}
            to="/"
            end
          >
            Каталог
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) => isActive
              ? 'inline-flex items-center rounded-lg bg-blue-700 px-3 py-2 text-sm font-medium text-white'
              : 'inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100'}
            to="/favorites"
          >
            Избранное
            <span className="ml-2 inline-flex min-w-6 justify-center rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-800">
              {favoritesCount}
            </span>
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}
