import type { SimpleIcon } from 'simple-icons'
import {
  siAlibabacloud,
  siApachekafka,
  siApacherocketmq,
  siApachespark,
  siDocker,
  siGit,
  siGo,
  siKubernetes,
  siLinux,
  siMinio,
  siMysql,
  siNginx,
  siOpenjdk,
  siPostgresql,
  siPython,
  siRedis,
  siSpring,
  siSpringboot,
  siVuedotjs,
} from 'simple-icons'

type Props = {
  name: string
  color?: string
  inverse?: boolean
}

const iconMap: Record<string, SimpleIcon> = {
  Java: siOpenjdk,
  'Spring Boot': siSpringboot,
  'Spring Cloud': siSpring,
  MySQL: siMysql,
  Redis: siRedis,
  Docker: siDocker,
  Kubernetes: siKubernetes,
  Kafka: siApachekafka,
  Go: siGo,
  Linux: siLinux,
  Nginx: siNginx,
  RocketMQ: siApacherocketmq,
  Git: siGit,
  Vue3: siVuedotjs,
  MinIO: siMinio,
  PostgreSQL: siPostgresql,
  Python: siPython,
  Spark: siApachespark,
  'Cloud Alibaba': siAlibabacloud,
}

const fallbackLabels: Record<string, string> = {
  OAuth2: 'O2',
  MQ: 'MQ',
  Zookeeper: 'ZK',
  'XXL-Job': 'XXL',
}

function isDark(hex: string) {
  const value = hex.replace('#', '')
  const red = Number.parseInt(value.slice(0, 2), 16)
  const green = Number.parseInt(value.slice(2, 4), 16)
  const blue = Number.parseInt(value.slice(4, 6), 16)
  return (red * 299 + green * 587 + blue * 114) / 1000 < 92
}

function initials(name: string) {
  return (
    fallbackLabels[name] ??
    name
      .split(/[\s-]+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 3)
      .toUpperCase()
  )
}

export default function TechBadge({ name, color, inverse = false }: Props) {
  const icon = iconMap[name]
  const brandColor = icon ? `#${icon.hex}` : color ?? '#64748b'
  const iconColor = inverse && isDark(brandColor) ? '#e2e8f0' : brandColor

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
        inverse
          ? 'border-white/10 bg-white/[0.045] text-slate-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white'
          : 'border-slate-200 bg-white text-slate-600 shadow-sm hover:border-purple-200 hover:text-slate-800'
      }`}
      title={icon?.title ?? name}
    >
      <span
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md"
        style={{ backgroundColor: `${brandColor}18`, color: iconColor }}
      >
        {icon ? (
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d={icon.path} />
          </svg>
        ) : (
          <span className="text-[8px] font-bold tracking-[-0.04em]" aria-hidden="true">
            {initials(name)}
          </span>
        )}
      </span>
      {name}
    </span>
  )
}
