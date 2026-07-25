import { GitFork, Star } from 'lucide-react'
import { openSourceRepos, siteInfo } from '../data'
import { GithubIcon } from '../components/BrandIcons'

export default function OpenSource() {
  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="mb-2 text-2xl font-bold text-slate-800 sm:text-3xl">
              开源项目
            </h1>
            <p className="text-sm text-slate-500">
              开源是技术成长的重要途径，这些是我维护或参与的项目。
            </p>
          </div>
          <a
            href={`https://${siteInfo.github}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800"
          >
            <GithubIcon className="h-4 w-4" />
            查看更多 GitHub 项目
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {openSourceRepos.map((repo) => (
            <a
              key={repo.id}
              href={`https://${siteInfo.github}`}
              target="_blank"
              rel="noreferrer"
              className="card-hover flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <h3 className="font-semibold text-purple-600 hover:underline">
                  {repo.name}
                </h3>
                {repo.language && (
                  <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
                    {repo.language}
                  </span>
                )}
              </div>
              <p className="mb-4 flex-1 text-sm text-slate-500">{repo.desc}</p>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5" />
                  {repo.stars}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="h-3.5 w-3.5" />
                  {repo.forks}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
