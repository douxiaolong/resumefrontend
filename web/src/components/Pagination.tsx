type Props = {
  page: number
  total: number
  onChange: (page: number) => void
}

export default function Pagination({ page, total, onChange }: Props) {
  if (total <= 1) return null

  const pages = Array.from({ length: total }, (_, i) => i + 1)

  return (
    <nav className="mt-10 flex items-center justify-center gap-2" aria-label="分页导航">
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onChange(p)}
          aria-label={`第 ${p} 页`}
          aria-current={p === page ? 'page' : undefined}
          className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition ${
            p === page
              ? 'bg-purple-500 text-white shadow-md shadow-purple-500/30'
              : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
          }`}
        >
          {p}
        </button>
      ))}
    </nav>
  )
}
