import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, ExternalLink } from 'lucide-react'
import TechBadge from '../components/TechBadge'
import { projects } from '../data'
import { GithubIcon } from '../components/BrandIcons'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id) ?? projects[1]

  const features = project.features ?? [
    '高性能架构设计',
    '完善的监控与告警',
    '支持水平扩展',
    '完善的单元测试与集成测试',
  ]

  const results = project.results ?? [
    { label: '日活', value: '10万+' },
    { label: '可用性', value: '99.9%' },
    { label: '响应时间', value: '<100ms' },
    { label: '覆盖率', value: '90%+' },
  ]

  const highlights = project.highlights ?? [
    '清晰的分层架构设计',
    '完善的异常处理与重试机制',
    '支持高并发访问场景',
    '可观测性与运维友好',
  ]

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <Link
          to="/projects"
          className="mb-6 inline-flex items-center gap-1 text-sm text-slate-500 transition hover:text-purple-500"
        >
          <ArrowLeft className="h-4 w-4" />
          返回项目列表
        </Link>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="mb-3 text-2xl font-bold text-slate-800 sm:text-3xl">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <TechBadge key={t} name={t} />
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                className="inline-flex items-center gap-1.5 rounded-xl bg-purple-500 px-4 py-2 text-sm font-medium text-white hover:bg-purple-600"
              >
                <ExternalLink className="h-4 w-4" />
                在线演示
              </a>
            )}
          </div>
        </div>

        {/* Intro */}
        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold text-slate-800">
            项目简介
          </h2>
          <p className="text-sm leading-7 text-slate-500">{project.desc}</p>
        </section>

        {/* Architecture */}
        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-slate-800">
            系统架构
          </h2>
          <div className="overflow-x-auto">
            <div className="mx-auto flex min-w-[640px] items-center justify-center gap-3 py-4">
              {/* Client */}
              <div className="flex flex-col items-center gap-2">
                <span className="text-xs font-medium text-slate-400">
                  客户端
                </span>
                <div className="flex flex-col gap-2">
                  <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-center text-xs font-medium text-blue-700">
                    Web
                  </div>
                  <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-center text-xs font-medium text-blue-700">
                    App
                  </div>
                  <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-center text-xs font-medium text-blue-700">
                    用户
                  </div>
                </div>
              </div>

              <Arrow />

              <div className="flex flex-col items-center gap-2">
                <span className="text-xs font-medium text-slate-400">网关</span>
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-5 py-3 text-xs font-medium text-emerald-700">
                  Nginx
                </div>
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-5 py-3 text-xs font-medium text-emerald-700">
                  网关层
                </div>
              </div>

              <Arrow />

              <div className="flex flex-col items-center gap-2">
                <span className="text-xs font-medium text-slate-400">
                  秒杀服务集群
                </span>
                <div className="flex flex-col gap-2 rounded-xl border border-dashed border-purple-300 bg-purple-50/50 p-3">
                  {['秒杀服务1', '秒杀服务2', '秒杀服务N'].map((s) => (
                    <div
                      key={s}
                      className="rounded-lg border border-purple-200 bg-white px-4 py-2 text-center text-xs font-medium text-purple-700"
                    >
                      {s}
                    </div>
                  ))}
                </div>
              </div>

              <Arrow />

              <div className="flex flex-col gap-2">
                <span className="text-center text-xs font-medium text-slate-400">
                  存储
                </span>
                {[
                  { name: 'Redis', sub: '预减库存' },
                  { name: 'RabbitMQ', sub: '异步下单' },
                  { name: 'MySQL', sub: '订单/库存' },
                ].map((s) => (
                  <div
                    key={s.name}
                    className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-center"
                  >
                    <div className="text-xs font-medium text-amber-800">
                      {s.name}
                    </div>
                    <div className="text-[10px] text-amber-600">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features + Highlights */}
        <div className="mb-8 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-800">
              核心功能
            </h2>
            <ul className="space-y-3">
              {features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-sm text-slate-600"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-500" />
                  {f}
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-800">
              技术亮点
            </h2>
            <ul className="space-y-3">
              {highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-sm text-slate-600"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  {h}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Results */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-slate-800">
            项目成果
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {results.map((r) => (
              <div
                key={r.label}
                className="rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 p-5 text-center"
              >
                <div className="mb-1 text-xl font-bold text-purple-600 sm:text-2xl">
                  {r.value}
                </div>
                <div className="text-xs text-slate-500">{r.label}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

function Arrow() {
  return (
    <div className="flex items-center text-slate-300">
      <div className="h-px w-6 bg-slate-300" />
      <div className="h-0 w-0 border-y-4 border-l-6 border-y-transparent border-l-slate-300" />
    </div>
  )
}
