import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import ProjectCard from '../components/ProjectCard'
import Pagination from '../components/Pagination'
import { projects } from '../data'

const filters = [
  { key: 'all', label: '全部' },
  { key: 'personal', label: '个人项目' },
  { key: 'work', label: '工作项目' },
  { key: 'opensource', label: '开源项目' },
] as const

const PAGE_SIZE = 6

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]['key']>('all')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchFilter = filter === 'all' || p.category === filter
      const matchQuery =
        !query ||
        p.title.includes(query) ||
        p.desc.includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      return matchFilter && matchQuery
    })
  }, [filter, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-bold tracking-[0.18em] text-purple-500">
            PROJECT ARCHIVE
          </p>
          <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
            我的项目
          </h1>
          <p className="text-sm leading-7 text-slate-500">
            一些个人项目和工作项目，展示我的技术能力和解决问题的思路。
          </p>
        </div>

        <div className="surface-card mb-8 flex flex-col gap-4 rounded-2xl p-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="项目分类">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => {
                  setFilter(f.key)
                  setPage(1)
                }}
                aria-pressed={filter === f.key}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                  filter === f.key
                    ? 'bg-navy-900 text-white shadow-md shadow-navy-900/15'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <label htmlFor="project-search" className="sr-only">
              搜索项目
            </label>
            <input
              id="project-search"
              type="search"
              placeholder="搜索项目..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setPage(1)
              }}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-10 text-sm outline-none ring-purple-500/0 transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 sm:w-64"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setPage(1)
                }}
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="清除搜索"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between text-xs text-slate-400" aria-live="polite">
          <span>共找到 {filtered.length} 个项目</span>
          {query && <span>关键词：“{query}”</span>}
        </div>

        {current.length === 0 ? (
          <div className="surface-card rounded-3xl border-dashed py-20 text-center">
            <Search className="mx-auto mb-3 h-6 w-6 text-slate-300" />
            <p className="text-sm font-medium text-slate-600">没有找到匹配项目</p>
            <button
              type="button"
              onClick={() => {
                setFilter('all')
                setQuery('')
                setPage(1)
              }}
              className="mt-3 text-sm font-semibold text-purple-600 hover:text-purple-500"
            >
              清除筛选条件
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {current.map((p, index) => (
              <ProjectCard
                key={p.id}
                project={p}
                showStats
                index={(page - 1) * PAGE_SIZE + index + 1}
              />
            ))}
          </div>
        )}

        <Pagination
          page={page}
          total={totalPages}
          onChange={(p) => {
            setPage(p)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        />
      </div>
    </div>
  )
}
