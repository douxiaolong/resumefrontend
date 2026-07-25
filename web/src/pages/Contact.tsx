import { useState, type FormEvent } from 'react'
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { siteInfo } from '../data'
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
} from '../components/BrandIcons'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSent(true)
    const subject = encodeURIComponent(form.subject || `来自 ${form.name} 的网站留言`)
    const body = encodeURIComponent(
      `姓名：${form.name}\n邮箱：${form.email}\n\n${form.message}`,
    )
    window.location.href = `mailto:${siteInfo.email}?subject=${subject}&body=${body}`
  }

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-bold tracking-[0.18em] text-purple-500">
            LET&apos;S CONNECT
          </p>
          <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
            联系我
          </h1>
          <p className="text-sm leading-7 text-slate-500">
            如果有好的项目合作，或者有合作机会，欢迎随时联系我！
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
          {/* Info card */}
          <div className="relative overflow-hidden rounded-3xl bg-navy-900 p-6 text-white shadow-xl sm:p-8">
            <div className="hero-grid pointer-events-none absolute inset-0 opacity-40" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl" />
            <div className="relative">
            <h2 className="mb-6 text-lg font-semibold">联系方式</h2>
            <div className="space-y-5 text-sm">
              <a
                href={`mailto:${siteInfo.email}`}
                className="flex items-center gap-3 text-slate-300 transition hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                  <Mail className="h-4 w-4" />
                </span>
                {siteInfo.email}
              </a>
              <div className="flex items-center gap-3 text-slate-300">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                  <Phone className="h-4 w-4" />
                </span>
                {siteInfo.phone}
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                  <MessageCircle className="h-4 w-4" />
                </span>
                微信：{siteInfo.wechat}
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                  <MapPin className="h-4 w-4" />
                </span>
                {siteInfo.location}
              </div>
              <a
                href={`https://${siteInfo.github}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-slate-300 transition hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                  <GithubIcon className="h-4 w-4" />
                </span>
                GitHub · {siteInfo.github}
              </a>
            </div>

            <div className="mt-10 flex gap-3">
              {[
                { Icon: GithubIcon, href: `https://${siteInfo.github}` },
                { Icon: TwitterIcon, href: '#' },
                { Icon: LinkedinIcon, href: '#' },
                { Icon: Mail, href: `mailto:${siteInfo.email}` },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  aria-label={i === 0 ? 'GitHub' : i === 1 ? 'X' : i === 2 ? 'LinkedIn' : '邮箱'}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-purple-400/40 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            </div>
          </div>

          {/* Form */}
          <div className="surface-card rounded-3xl p-6 sm:p-8">
            <div className="mb-7">
              <h2 className="mb-2 text-lg font-semibold text-slate-800">写封邮件</h2>
              <p className="text-xs leading-6 text-slate-500">
                填写后会唤起你的默认邮件应用，内容不会上传到网站服务器。
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-slate-700">
                    姓名
                  </label>
                  <input
                    id="contact-name"
                    required
                    type="text"
                    autoComplete="name"
                    placeholder="请输入您的姓名"
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-slate-700">
                    邮箱
                  </label>
                  <input
                    id="contact-email"
                    required
                    type="email"
                    autoComplete="email"
                    placeholder="请输入您的邮箱"
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-slate-700">
                  主题
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="消息主题（可选）"
                  value={form.subject}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, subject: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-slate-700">
                  留言
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="请输入您的留言内容..."
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition hover:-translate-y-0.5 hover:bg-purple-600"
              >
                {sent ? <CheckCircle2 className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                {sent ? '已唤起邮箱' : '用邮箱发送'}
              </button>
              <p className="sr-only" role="status" aria-live="polite">
                {sent ? '已唤起默认邮件应用，请确认并发送邮件。' : ''}
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
