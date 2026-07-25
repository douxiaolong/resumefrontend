import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, FileText } from 'lucide-react'
import Pagination from '../components/Pagination'
import { blogPosts } from '../data'

const PAGE_SIZE = 5

export default function Blog() {
  const [page, setPage] = useState(1)
  const totalPages = Math.max(1, Math.ceil(blogPosts.length / PAGE_SIZE))
  const current = blogPosts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-8">
          <h1 className="mb-2 text-2xl font-bold text-slate-800 sm:text-3xl">
            技术博客
          </h1>
          <p className="text-sm text-slate-500">
            记录学习过程中的思考与总结。
          </p>
        </div>

        <div className="space-y-4">
          {current.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="card-hover flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-500">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="mb-1.5 text-base font-semibold text-slate-800 transition group-hover:text-purple-500">
                  {post.title}
                </h2>
                <p className="mb-2 line-clamp-2 text-sm text-slate-500">
                  {post.summary}
                </p>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </span>
                  {post.tags?.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-500"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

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
