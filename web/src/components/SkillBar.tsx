type Props = {
  name: string
  level: number
}

export default function SkillBar({ name, level }: Props) {
  return (
    <div className="mb-4">
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-700">{name}</span>
        <span className="text-slate-400">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="skill-bar h-full rounded-full bg-gradient-to-r from-purple-500 to-purple-400"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  )
}
