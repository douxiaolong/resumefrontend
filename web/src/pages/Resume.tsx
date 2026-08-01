import {
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Printer,
  Sparkles,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { GithubIcon } from '../components/BrandIcons'
import {
  education,
  experiences,
  resumeSkillGroups,
  siteInfo,
} from '../data'

type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
  icon: LucideIcon
}

function SectionHeading({
  id,
  eyebrow,
  title,
  icon: Icon,
}: SectionHeadingProps) {
  return (
    <div className="resume-section-heading">
      <span className="resume-section-icon" aria-hidden="true">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <p className="resume-section-eyebrow">{eyebrow}</p>
        <h2 id={id} className="resume-section-title">
          {title}
        </h2>
      </div>
    </div>
  )
}

export default function Resume() {
  return (
    <div className="resume-page">
      <div className="resume-shell relative mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="resume-screen-only mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1 text-xs font-bold tracking-[0.2em] text-purple-500">
              CURRICULUM VITAE
            </p>
            <p className="text-sm text-slate-500">个人履历 · 在线阅读与 A4 导出</p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-purple-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition hover:-translate-y-0.5 hover:bg-purple-600"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              打印 / 导出 PDF
            </button>
            <a
              href={`mailto:${siteInfo.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-purple-500/30 hover:text-purple-600"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              发送邮件
            </a>
          </div>
        </div>

        <article className="resume-sheet" aria-labelledby="resume-name">
          <header className="resume-hero">
            <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
            <div className="resume-hero-glow resume-hero-glow-left" />
            <div className="resume-hero-glow resume-hero-glow-right" />

            <div className="resume-hero-inner relative grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
              <div className="min-w-0">
                <div className="resume-hero-eyebrow">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  BACKEND ENGINEER
                </div>
                <h1 id="resume-name" className="resume-name">
                  {siteInfo.name}
                </h1>
                <p className="resume-role">{siteInfo.title}</p>
                <p className="resume-summary">{siteInfo.heroDesc}</p>
              </div>

              <div className="resume-contact-grid grid gap-2 sm:grid-cols-2">
                <a className="resume-contact-card" href={`mailto:${siteInfo.email}`}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="resume-contact-label">邮箱</span>
                    <span className="resume-contact-value">{siteInfo.email}</span>
                  </span>
                </a>
                <a className="resume-contact-card" href={`tel:${siteInfo.phone}`}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="resume-contact-label">电话</span>
                    <span className="resume-contact-value">{siteInfo.phone}</span>
                  </span>
                </a>
                <a
                  className="resume-contact-card"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteInfo.location)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`在地图中查看 ${siteInfo.location}（在新窗口打开）`}
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="resume-contact-label">所在地</span>
                    <span className="resume-contact-value">{siteInfo.location}</span>
                  </span>
                </a>
                <a
                  className="resume-contact-card"
                  href={`https://${siteInfo.github}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`GitHub ${siteInfo.github}（在新窗口打开）`}
                >
                  <GithubIcon className="h-4 w-4" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="resume-contact-label">GitHub</span>
                    <span className="resume-contact-value">{siteInfo.github}</span>
                  </span>
                </a>
              </div>
            </div>
          </header>

          <div className="resume-content grid lg:grid-cols-[0.34fr_0.66fr]">
            <div className="resume-main order-1 lg:order-2">
              <section aria-labelledby="resume-experience-title">
                <SectionHeading
                  id="resume-experience-title"
                  eyebrow="EXPERIENCE"
                  title="工作经历"
                  icon={BriefcaseBusiness}
                />

                <ol className="resume-timeline">
                  {experiences.map((experience, index) => (
                    <li className="resume-experience" key={experience.period}>
                      <span className="resume-experience-index" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="resume-experience-card">
                        <div className="resume-experience-header">
                          <div>
                            <h3 className="resume-experience-company">
                              {experience.company}
                            </h3>
                            <p className="resume-experience-role">{experience.role}</p>
                          </div>
                          <span className="resume-experience-period">
                            {experience.period}
                          </span>
                        </div>
                        <p className="resume-experience-copy">{experience.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            </div>

            <aside className="resume-sidebar order-2 lg:order-1" aria-label="简历补充信息">
              <section className="resume-section" aria-labelledby="resume-skills-title">
                <SectionHeading
                  id="resume-skills-title"
                  eyebrow="EXPERTISE"
                  title="技术能力"
                  icon={Wrench}
                />

                <div className="space-y-5">
                  {resumeSkillGroups.map((group) => (
                    <div className="resume-skill-group" key={group.label}>
                      <h3 className="resume-skill-group-title">{group.label}</h3>
                      <ul className="flex flex-wrap gap-2" aria-label={`${group.label}技能`}>
                        {group.items.map((skill) => (
                          <li className="resume-skill-pill" key={skill}>
                            <span aria-hidden="true" />
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section className="resume-section" aria-labelledby="resume-education-title">
                <SectionHeading
                  id="resume-education-title"
                  eyebrow="EDUCATION"
                  title="教育经历"
                  icon={GraduationCap}
                />

                <div className="resume-education-card">
                  <div className="resume-education-mark" aria-hidden="true">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="resume-education-period">{education.period}</span>
                    <h3 className="resume-education-school">{education.school}</h3>
                    <p className="resume-education-degree">{education.degree}</p>
                    <p className="resume-education-copy">{education.major}</p>
                  </div>
                </div>
              </section>
            </aside>
          </div>
        </article>
      </div>
    </div>
  )
}
