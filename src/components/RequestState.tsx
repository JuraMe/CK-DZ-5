interface RequestStateProps {
  status: 'loading' | 'error'
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'loading') {
    return (
      <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-700" role="status">
        Загрузка товаров…
      </p>
    )
  }

  return (
    <p className="rounded-xl border border-red-200 bg-red-50 p-6 text-center font-medium text-red-800" role="alert">
      Не удалось загрузить товары
    </p>
  )
}
