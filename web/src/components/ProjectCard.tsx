import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Boxes,
  BriefcaseBusiness,
  GitBranch,
  GitFork,
  Star,
  UserRound,
} from 'lucide-react'
import type { Project } from '../data'
import TechBadge from './TechBadge'

type Props = {
  project: Project
  showStats?: boolean
  index?: number
}

const categoryMeta = {
  personal: { label: '个人项目', Icon: UserRound, color: 'text-cyan-400' },
  work: { label: '工作项目', Icon: BriefcaseBusiness, color: 'text-purple-400' },
  opensource: { label: '开源项目', Icon: GitBranch, color: 'text-emerald-400' },
  all: { label: '项目', Icon: Boxes, color: 'text-purple-400' },
}

export default function ProjectCard({ project, showStats, index }: Props) {
  const { label, Icon, color } = categoryMeta[project.category]

  return (
    <article className="card-hover group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
      <div className="relative h-44 overflow-hidden bg-navy-900 p-5">
        <div className="hero-grid absolute inset-0 opacity-40" />
        <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-purple-500/25 blur-3xl" />
        <div className="relative flex items-center justify-between">
          <span className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${color}`}>
            <Icon className="h-3.5 w-3.5" />
            {label}
          </span>
          <span className="font-mono text-[10px] tracking-widest text-slate-600">
            {String(index ?? project.title.length).padStart(2, '0')}
          </span>
        </div>
        <div className="relative mt-7 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
            <div className="mb-2 h-1.5 w-8 rounded-full bg-cyan-400/60" />
            <div className="h-1 w-full rounded-full bg-white/10" />
            <div className="mt-1.5 h-1 w-2/3 rounded-full bg-white/8" />
          </div>
          <div className="flex items-center">
            <span className="h-px w-3 bg-purple-400/60" />
            <span className="h-1.5 w-1.5 rounded-full bg-purple-300" />
            <span className="h-px w-3 bg-purple-400/60" />
          </div>
          <div className="rounded-xl border border-purple-400/20 bg-purple-400/8 p-2.5">
            <div className="mb-2 flex gap-1">
              <span className="h-2 w-2 rounded-sm bg-purple-300/70" />
              <span className="h-2 w-2 rounded-sm bg-purple-300/40" />
              <span className="h-2 w-2 rounded-sm bg-purple-300/20" />
            </div>
            <div className="h-1 w-full rounded-full bg-white/10" />
            <div className="mt-1.5 h-1 w-3/4 rounded-full bg-white/8" />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold tracking-tight text-slate-800 transition group-hover:text-purple-600">
            {project.title}
          </h3>
          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-purple-500" />
        </div>
        <p className="mb-5 line-clamp-2 flex-1 text-sm leading-7 text-slate-500">
          {project.desc}
        </p>
        <div className="mb-5 flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <TechBadge key={tag} name={tag} />
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          {showStats && (project.stars != null || project.forks != null) ? (
            <div className="flex items-center gap-4 text-xs text-slate-400">
              {project.stars != null && (
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5" /> {project.stars}
                </span>
              )}
              {project.forks != null && (
                <span className="inline-flex items-center gap-1">
                  <GitFork className="h-3.5 w-3.5" /> {project.forks}
                </span>
              )}
            </div>
          ) : (
            <span className="text-xs text-slate-400">查看技术方案与成果</span>
          )}
          <Link
            to={`/projects/${project.id}`}
            aria-label={`查看${project.title}详情`}
            className="before:absolute before:inset-0 before:content-[''] text-xs font-semibold text-purple-600"
          >
            详情
          </Link>
        </div>
      </div>
    </article>
  )
}
