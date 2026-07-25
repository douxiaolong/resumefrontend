import {
  Award,
  BookOpen,
  Camera,
  Code2,
  Footprints,
  GitBranch,
  Music,
  Newspaper,
  Plane,
  Trophy,
  Zap,
} from 'lucide-react'
import SkillBar from '../components/SkillBar'
import {
  achievements,
  hobbies,
  philosophies,
  siteInfo,
  skills,
  stats,
} from '../data'

const hobbyIcons: Record<string, React.ElementType> = {
  阅读: BookOpen,
  跑步: Footprints,
  旅行: Plane,
  摄影: Camera,
  音乐: Music,
}

const philosophyIcons: Record<string, React.ElementType> = {
  code: Code2,
  zap: Zap,
  book: BookOpen,
}

const achieveIcons: Record<string, React.ElementType> = {
  'git-branch': GitBranch,
  trophy: Trophy,
  award: Award,
  newspaper: Newspaper,
}

export default function About() {
  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-20">
        {/* Header */}
        <div className="mb-14 grid items-start gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-purple-500">
              ABOUT ME
            </p>
            <h1 className="mb-5 max-w-2xl text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
              关于我
            </h1>
            <p className="mb-4 max-w-3xl text-base leading-8 text-slate-600">
              {siteInfo.aboutShort}
            </p>
            <p className="max-w-3xl whitespace-pre-line text-sm leading-7 text-slate-500">
              {siteInfo.aboutLong}
            </p>
          </div>
          <div className="surface-card mx-auto w-full max-w-sm overflow-hidden rounded-3xl p-7 text-center">
            <div className="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-purple-100 to-blue-100 text-5xl ring-8 ring-purple-500/5">
              👨‍💻
            </div>
            <h3 className="mb-1 font-semibold text-slate-800">{siteInfo.name}</h3>
            <p className="mb-4 text-sm text-slate-500">{siteInfo.title}</p>
            <div className="space-y-2 text-left text-xs text-slate-500">
              <p>
                <span className="text-slate-400">地点：</span>
                {siteInfo.location}
              </p>
              <p>
                <span className="text-slate-400">邮箱：</span>
                {siteInfo.email}
              </p>
              <p>
                <span className="text-slate-400">GitHub：</span>
                {siteInfo.github}
              </p>
              <p>
                <span className="text-slate-400">博客：</span>
                {siteInfo.blog}
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s, index) => (
            <div
              key={s.label}
              className="surface-card relative overflow-hidden rounded-2xl p-5 text-center"
            >
              <span className="absolute left-3 top-2 font-mono text-[9px] text-slate-300">
                0{index + 1}
              </span>
              <div className="mb-1 text-2xl font-bold text-purple-500">
                {s.value}
              </div>
              <div className="text-xs text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div className="mb-12">
          <h2 className="mb-6 text-xl font-bold text-slate-800">技术能力</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-slate-700">
                后端开发
              </h3>
              {skills.backend.map((s) => (
                <SkillBar key={s.name} name={s.name} level={s.level} />
              ))}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-slate-700">
                数据库
              </h3>
              {skills.middleware.map((s) => (
                <SkillBar key={s.name} name={s.name} level={s.level} />
              ))}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-slate-700">
                基础设施
              </h3>
              {skills.infra.map((s) => (
                <SkillBar key={s.name} name={s.name} level={s.level} />
              ))}
            </div>
          </div>
        </div>

        {/* Philosophy */}
        <div className="mb-12">
          <h2 className="mb-6 text-xl font-bold text-slate-800">我的理念</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {philosophies.map((p) => {
              const Icon = philosophyIcons[p.icon] ?? Code2
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-500">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-1 font-semibold text-slate-800">
                    {p.title}
                  </h3>
                  <p className="text-sm text-slate-500">{p.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-12">
          <h2 className="mb-6 text-xl font-bold text-slate-800">个人成就</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((a) => {
              const Icon = achieveIcons[a.icon] ?? Award
              return (
                <div
                  key={a.title}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-500">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">
                      {a.title}
                    </h3>
                    <p className="text-xs text-slate-500">{a.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Hobbies */}
        <div>
          <h2 className="mb-6 text-xl font-bold text-slate-800">兴趣爱好</h2>
          <div className="flex flex-wrap gap-4">
            {hobbies.map((h) => {
              const Icon = hobbyIcons[h.name] ?? BookOpen
              return (
                <div
                  key={h.name}
                  className="flex w-24 flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-50 text-purple-500">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm text-slate-600">{h.name}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
