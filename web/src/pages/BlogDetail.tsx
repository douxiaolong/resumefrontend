import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Calendar, Eye } from 'lucide-react'
import { blogPosts } from '../data'

export default function BlogDetail() {
  const { id } = useParams()
  const post = blogPosts.find((p) => p.id === id) ?? blogPosts[0]

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <Link
          to="/blog"
          className="mb-6 inline-flex items-center gap-1 text-sm text-slate-500 transition hover:text-purple-500"
        >
          <ArrowLeft className="h-4 w-4" />
          返回博客列表
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1fr_240px]">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h1 className="mb-4 text-2xl font-bold leading-snug text-slate-800 sm:text-3xl">
              {post.title}
            </h1>
            <div className="mb-8 flex flex-wrap items-center gap-4 border-b border-slate-100 pb-6 text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {post.date}
              </span>
              {post.views && (
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="h-4 w-4" />
                  {post.views}
                </span>
              )}
              {post.tags?.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-medium text-purple-600"
                >
                  {t}
                </span>
              ))}
            </div>
            <div
              className="prose-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </article>

          {post.toc && post.toc.length > 0 && (
            <aside className="hidden lg:block">
              <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="mb-3 text-sm font-semibold text-slate-800">
                  目录
                </h3>
                <nav className="space-y-1.5">
                  {post.toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block text-sm text-slate-500 transition hover:text-purple-500 ${
                        item.level === 2 ? 'pl-3' : ''
                      }`}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  )
}
