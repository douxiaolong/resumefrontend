import { Download, Mail, MapPin, Phone } from 'lucide-react'
import {
  education,
  experiences,
  resumeSkills,
  siteInfo,
} from '../data'

export default function Resume() {
  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="mb-1 text-2xl font-bold text-slate-800 sm:text-3xl">
              简历
            </h1>
            <p className="text-sm text-slate-500">
              {siteInfo.name} · {siteInfo.title}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-purple-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-purple-500/25 hover:bg-purple-600"
            >
              <Download className="h-4 w-4" />
              下载 PDF 简历
            </button>
            <a
              href={`mailto:${siteInfo.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              在线联系
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Header */}
          <div className="border-b border-slate-100 bg-gradient-to-r from-navy-900 to-navy-800 px-6 py-8 text-white sm:px-8">
            <h2 className="mb-1 text-2xl font-bold">{siteInfo.name}</h2>
            <p className="mb-4 text-purple-300">{siteInfo.title}</p>
            <div className="flex flex-wrap gap-4 text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" />
                {siteInfo.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" />
                {siteInfo.phone}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {siteInfo.location}
              </span>
            </div>
          </div>

          <div className="grid gap-0 md:grid-cols-[1fr_1.4fr]">
            {/* Left */}
            <div className="border-b border-slate-100 p-6 sm:p-8 md:border-b-0 md:border-r">
              <section className="mb-8">
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-800">
                  基本信息
                </h3>
                <dl className="space-y-2.5 text-sm">
                  <div className="flex gap-2">
                    <dt className="w-14 shrink-0 text-slate-400">姓名</dt>
                    <dd className="text-slate-700">{siteInfo.name}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-14 shrink-0 text-slate-400">职位</dt>
                    <dd className="text-slate-700">{siteInfo.title}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-14 shrink-0 text-slate-400">邮箱</dt>
                    <dd className="text-slate-700">{siteInfo.email}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-14 shrink-0 text-slate-400">电话</dt>
                    <dd className="text-slate-700">{siteInfo.phone}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-14 shrink-0 text-slate-400">GitHub</dt>
                    <dd className="text-slate-700">{siteInfo.github}</dd>
                  </div>
                </dl>
              </section>

              <section>
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-800">
                  技能清单
                </h3>
                <div className="flex flex-wrap gap-2">
                  {resumeSkills.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg bg-purple-50 px-2.5 py-1 text-xs font-medium text-purple-600"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {/* Right */}
            <div className="p-6 sm:p-8">
              <section className="mb-8">
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-800">
                  工作经历
                </h3>
                <div className="space-y-5">
                  {experiences.map((exp, i) => (
                    <div key={i}>
                      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-semibold text-slate-800">
                          {exp.company}
                        </span>
                        <span className="text-xs text-slate-400">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mb-1 text-sm font-medium text-purple-500">
                        {exp.role}
                      </p>
                      <p className="text-sm leading-relaxed text-slate-500">
                        {exp.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-800">
                  教育经历
                </h3>
                <div>
                  <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-slate-800">
                      {education.school}
                    </span>
                    <span className="text-xs text-slate-400">
                      {education.period}
                    </span>
                  </div>
                  <p className="mb-1 text-sm font-medium text-purple-500">
                    {education.degree}
                  </p>
                  <p className="text-sm text-slate-500">{education.major}</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
