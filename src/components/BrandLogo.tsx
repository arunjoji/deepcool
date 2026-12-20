interface BrandLogoProps {
  variant?: 'dark' | 'light'
  compact?: boolean
}

export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-sm ${
          isLight
            ? 'bg-sky-400/15 ring-1 ring-sky-300/40'
            : 'bg-navy-900 ring-1 ring-sky-500/20'
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M20 4.5V35.5M4.5 20H35.5M9.1 9.1L30.9 30.9M30.9 9.1L9.1 30.9"
            stroke="#38BDF8"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M20 9.5L16.8 6.5M20 9.5L23.2 6.5M20 30.5L16.8 33.5M20 30.5L23.2 33.5M9.5 20L6.5 16.8M9.5 20L6.5 23.2M30.5 20L33.5 16.8M30.5 20L33.5 23.2"
            stroke="#7DD3FC"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle
            cx="20"
            cy="20"
            r="4.2"
            fill={isLight ? '#FFFFFF' : '#FFFFFF'}
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight sm:text-xl ${
            isLight ? 'text-white' : 'text-navy-900'
          }`}
        >
          Deep Cool{' '}
          <span className={isLight ? 'text-sky-400' : 'text-cool-600'}>
            Service
          </span>
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
              isLight ? 'text-sky-200/80' : 'text-slate-500'
            }`}
          >
            AC • Fridge • Washing Machine
          </span>
        )}
      </span>
    </span>
  )
}
