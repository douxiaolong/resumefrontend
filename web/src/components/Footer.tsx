import { ArrowUpRight, Code2, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { navItems, siteInfo } from '../data'
import { GithubIcon } from './BrandIcons'

export default function Footer() {
  return (
    <footer className="print-hidden border-t border-white/5 bg-navy-950 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1fr_auto_auto] md:gap-16">
        <div className="max-w-sm">
          <Link to="/" className="mb-4 inline-flex items-center gap-3 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500">
              <Code2 className="h-4 w-4" />
            </span>
            <span className="font-bold">{siteInfo.name}</span>
          </Link>
          <p className="text-sm leading-7">
            用清晰的架构和可靠的工程实践，构建稳定、可演进的后端系统。
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-semibold tracking-[0.16em] text-slate-200">
            快速导航
          </h2>
          <nav className="grid grid-cols-2 gap-x-7 gap-y-3 text-sm" aria-label="页脚导航">
            {navItems.slice(0, 6).map((item) => (
              <Link key={item.path} to={item.path} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-semibold tracking-[0.16em] text-slate-200">
            保持联系
          </h2>
          <div className="space-y-3 text-sm">
            <a
              href={`mailto:${siteInfo.email}`}
              className="flex items-center gap-2 transition hover:text-white"
            >
              <Mail className="h-4 w-4" />
              {siteInfo.email}
            </a>
            <a
              href={`https://${siteInfo.github}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} {siteInfo.name}. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            由 React 与持续的好奇心驱动
          </p>
        </div>
      </div>
    </footer>
  )
}
