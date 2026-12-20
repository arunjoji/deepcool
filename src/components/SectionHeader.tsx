interface SectionHeaderProps {
  eyebrow: string
  title: string
  description?: string
  align?: 'center' | 'left'
  dark?: boolean
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
}: SectionHeaderProps) {
  const alignClasses = align === 'center' ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl'

  return (
    <div className={alignClasses}>
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
          dark
            ? 'bg-sky-400/15 text-sky-300 ring-1 ring-sky-400/30'
            : 'bg-ice-100 text-cool-700 ring-1 ring-cool-500/15'
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3.5 text-base leading-relaxed sm:text-lg ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
