import { useState } from 'react'
import type { SubmitEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
  onReset: () => void
}

export default function SearchForm({ onSearch, onReset }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()

    if (query === '') {
      setError('Введите название товара')
      return
    }

    if (query.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(query)
  }

  function handleReset() {
    setValue('')
    setError('')
    onReset()
  }

  return (
    <form
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
      role="search"
      noValidate
      onSubmit={handleSubmit}
    >
      <label className="block text-sm font-medium text-slate-700" htmlFor="search-query">
        Поиск по названию
      </label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          id="search-query"
          className={error
            ? 'w-full min-w-0 flex-1 rounded-lg border border-red-500 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-red-200'
            : 'w-full min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200'}
          type="search"
          name="query"
          value={value}
          placeholder="Например, lipstick"
          autoComplete="off"
          aria-invalid={error !== ''}
          aria-describedby={error ? 'search-error' : undefined}
          onChange={(event) => setValue(event.target.value)}
        />
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <button
            className="rounded-lg bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            type="submit"
          >
            Найти
          </button>
          <button
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-300"
            type="button"
            onClick={handleReset}
          >
            Сбросить
          </button>
        </div>
      </div>
      {error && (
        <p id="search-error" className="mt-2 text-sm font-medium text-red-700" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
