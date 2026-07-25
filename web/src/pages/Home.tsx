import { Link } from 'react-router-dom'
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Boxes,
  CheckCircle2,
  Database,
  Download,
  Mail,
  Server,
  Sparkles,
} from 'lucide-react'
import { experiences, projects, siteInfo, techStack } from '../data'
import ProjectCard from '../components/ProjectCard'
import TechBadge from '../components/TechBadge'
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../components/BrandIcons'

const socialLinks = [
  { Icon: GithubIcon, href: `https://${siteInfo.github}`, label: 'GitHub' },
  { Icon: TwitterIcon, href: '#', label: 'X' },
  { Icon: LinkedinIcon, href: '#', label: 'LinkedIn' },
  { Icon: Mail, href: `mailto:${siteInfo.email}`, label: '邮箱' },
]

const heroStats = [
  { value: '5+', label: '年工程经验' },
  { value: '30+', label: '项目实践' },
  { value: '99.99%', label: '可用性目标' },
]

export default function Home() {
  const featured = projects.slice(0, 3)

  return (
    <div className="overflow-hidden">
      <section className="relative bg-navy-900">
        <div className="hero-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-purple-500/16 blur-[110px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-cyan-400/10 blur-[120px]" />

        <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:py-24">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/8 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
              </span>
              目前开放技术交流与合作
            </div>

            <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-purple-300">
              {siteInfo.name} · BACKEND ENGINEER
            </p>
            <h1 className="mb-6 text-4xl font-bold leading-[1.12] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
              把复杂系统，
              <br />
              做得<span className="text-gradient">稳定且简单</span>。
            </h1>
            <p className="mb-8 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              专注高并发与分布式系统，用清晰的架构和可靠的工程实践，
              把业务问题转化为可持续演进的技术方案。
            </p>

            <div className="mb-10 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="theme-fixed-light group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-navy-900 shadow-xl shadow-black/15 transition hover:-translate-y-0.5 hover:bg-slate-100"
              >
                查看代表项目
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
                在线简历
              </Link>
            </div>

            <div className="flex flex-col gap-6 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="grid grid-cols-3 gap-7">
                {heroStats.map((item) => (
                  <div key={item.label}>
                    <div className="text-lg font-bold text-white">{item.value}</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">{item.label}</div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                {socialLinks.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:-translate-y-0.5 hover:border-purple-400/50 hover:bg-purple-400/10 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl" aria-hidden="true">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-purple-500/20 to-cyan-400/5 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-navy-950/70 shadow-2xl shadow-black/30 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[10px] tracking-widest text-slate-500">
                  SYSTEM OVERVIEW
                </span>
                <span className="flex items-center gap-1.5 text-[10px] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  HEALTHY
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <div className="mb-6 flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.035] p-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300">
                    <Activity className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-200">实时请求吞吐</span>
                      <span className="font-mono text-xs text-emerald-300">10.8k req/s</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
                      <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-purple-500 to-cyan-400" />
                    </div>
                  </div>
                </div>

                <div className="grid items-stretch gap-3 sm:grid-cols-[0.78fr_1fr_0.78fr]">
                  <div className="flex flex-col justify-center rounded-2xl border border-white/8 bg-white/[0.035] p-4">
                    <Server className="mb-3 h-5 w-5 text-cyan-300" />
                    <p className="text-xs font-semibold text-white">API Gateway</p>
                    <p className="mt-1 font-mono text-[10px] text-slate-500">traffic · auth</p>
                  </div>

                  <div className="rounded-2xl border border-purple-400/20 bg-purple-500/8 p-3">
                    <div className="mb-2 flex items-center gap-2 px-1">
                      <Boxes className="h-4 w-4 text-purple-300" />
                      <span className="text-[11px] font-medium text-purple-200">Service Cluster</span>
                    </div>
                    {['order-service', 'inventory-service', 'payment-service'].map(
                      (service) => (
                        <div
                          key={service}
                          className="mb-1.5 flex items-center justify-between rounded-lg bg-navy-950/70 px-2.5 py-2 last:mb-0"
                        >
                          <span className="font-mono text-[9px] text-slate-300">{service}</span>
                          <CheckCircle2 className="h-3 w-3 text-emerald-300" />
                        </div>
                      ),
                    )}
                  </div>

                  <div className="flex flex-col justify-center rounded-2xl border border-white/8 bg-white/[0.035] p-4">
                    <Database className="mb-3 h-5 w-5 text-amber-300" />
                    <p className="text-xs font-semibold text-white">Data Layer</p>
                    <p className="mt-1 font-mono text-[10px] text-slate-500">redis · mysql</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 divide-x divide-white/8 rounded-2xl border border-white/8 bg-white/[0.025] py-3">
                  {[
                    ['P99', '46ms'],
                    ['UPTIME', '99.99%'],
                    ['ERROR', '0.02%'],
                  ].map(([label, value]) => (
                    <div key={label} className="text-center">
                      <p className="font-mono text-[9px] text-slate-500">{label}</p>
                      <p className="mt-1 font-mono text-xs font-semibold text-slate-200">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="surface-card rounded-3xl p-7 sm:p-9">
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-500">
              <Sparkles className="h-5 w-5" />
            </div>
            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-purple-500">
              ABOUT ME
            </p>
            <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
              不只关注代码，更关注问题是否真正被解决。
            </h2>
            <p className="mb-7 text-sm leading-7 text-slate-500">
              {siteInfo.aboutShort}
            </p>
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-purple-600"
            >
              了解我的经历与方法
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="rounded-3xl bg-navy-900 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-9">
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-bold tracking-[0.18em] text-purple-300">
                  TOOLBOX
                </p>
                <h2 className="text-2xl font-bold">日常使用的技术栈</h2>
              </div>
              <span className="hidden text-xs text-slate-500 sm:block">12 tools / 4 domains</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {techStack.map((technology) => (
                <TechBadge
                  key={technology.name}
                  name={technology.name}
                  color={technology.color}
                  inverse
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200/70 bg-white py-20 dark:border-slate-800 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.36fr_0.64fr]">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-purple-500">EXPERIENCE</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-800">从业务现场，积累工程判断。</h2>
            <p className="mt-5 text-sm leading-7 text-slate-500">
              经历不是时间的堆叠，而是对复杂度、稳定性和团队协作不断加深的理解。
            </p>
          </div>

          <div className="space-y-3">
            {experiences.map((experience, index) => (
              <article
                key={experience.period}
                className="group grid gap-4 rounded-2xl border border-transparent px-5 py-5 transition hover:border-slate-200 hover:bg-slate-50 sm:grid-cols-[3rem_1fr] dark:hover:border-slate-700"
              >
                <span className="text-xl font-bold text-slate-200 transition group-hover:text-purple-400 dark:text-slate-700">
                  0{index + 1}
                </span>
                <div>
                  <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="font-semibold text-slate-800">{experience.company}</h3>
                    <span className="font-mono text-[11px] text-slate-400">{experience.period}</span>
                  </div>
                  <p className="mb-2 text-sm font-medium text-purple-500">{experience.role}</p>
                  <p className="text-sm leading-7 text-slate-500">{experience.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-purple-500">SELECTED WORK</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-800">把技术能力放进真实项目里。</h2>
          </div>
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-purple-600"
          >
            浏览全部项目
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index + 1} />
          ))}
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="hero-grid pointer-events-none absolute inset-0 opacity-50" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/20 blur-[90px]" />
          <div className="relative">
            <BookOpen className="mx-auto mb-5 h-7 w-7 text-purple-300" />
            <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">想聊聊系统设计，或一起做点有意思的事？</h2>
            <p className="mx-auto mb-7 max-w-xl text-sm leading-7 text-slate-400">
              你可以先看看我的技术文章，也可以直接发消息。通常会在一个工作日内回复。
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="theme-fixed-light inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition hover:-translate-y-0.5 hover:bg-slate-100"
              >
                开始交流
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/blog"
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                阅读博客
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
