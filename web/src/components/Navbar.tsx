import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Code2, Menu, MessageCircle, Moon, Sun, X } from 'lucide-react'
import { navItems, siteInfo } from '../data'
import { GithubIcon } from './BrandIcons'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('lz-theme')
      return saved
        ? saved === 'dark'
        : window.matchMedia('(prefers-color-scheme: dark)').matches
    } catch {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('lz-theme', dark ? 'dark' : 'light')
    } catch {
      // Browsing contexts with disabled storage can still use the current theme.
    }
  }, [dark])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <header
      className={`print-hidden sticky top-0 z-50 border-b backdrop-blur-xl transition-all ${
        scrolled
          ? 'border-white/10 bg-navy-900/92 shadow-lg shadow-navy-950/10'
          : 'border-white/5 bg-navy-900'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all sm:px-6 ${
          scrolled ? 'h-15' : 'h-18'
        }`}
      >
        <Link
          to="/"
          className="group flex items-center gap-3 text-white"
          aria-label={`${siteInfo.name} 首页`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-purple-500 to-cyan-500 shadow-lg shadow-purple-500/20 transition group-hover:rotate-3 group-hover:scale-105">
            <Code2 className="h-4.5 w-4.5" />
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-bold leading-none tracking-wide">
              {siteInfo.name}
            </span>
            <span className="mt-1 block text-[10px] text-slate-400">
              Backend Engineer
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="主导航">
          {navItems.filter((item) => item.path !== '/contact').map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative rounded-lg px-3 py-2 text-[13px] transition-colors ${
                  isActive
                    ? 'font-semibold text-white after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-purple-400'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="theme-fixed-light mr-1 hidden items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-100 lg:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            联系我
          </Link>
          <button
            type="button"
            onClick={() => setDark((value) => !value)}
            className="rounded-lg p-2.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
            aria-label={dark ? '切换到浅色主题' : '切换到深色主题'}
            aria-pressed={dark}
            title={dark ? '切换到浅色主题' : '切换到深色主题'}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a
            href={`https://${siteInfo.github}`}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-lg p-2.5 text-slate-300 transition hover:bg-white/10 hover:text-white sm:block"
            aria-label="GitHub"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            className="rounded-lg p-2.5 text-slate-300 transition hover:bg-white/10 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? '关闭菜单' : '打开菜单'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className="border-t border-white/5 bg-navy-900/98 px-4 py-4 shadow-2xl lg:hidden"
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-1" aria-label="移动端导航">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm transition ${
                    isActive
                      ? 'bg-purple-500/15 font-semibold text-purple-300'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
