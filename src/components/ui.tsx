import type { ReactNode } from 'react'

export type Estado = 'vazia' | 'cheia' | 'certa' | 'errada' | 'escura' | 'marca'

const ESTADOS: Record<Estado, string> = {
  vazia: 'border-ink text-ink',
  cheia: 'border-ink bg-ink text-white',
  certa: 'border-acerto bg-acerto text-white',
  errada: 'border-erro bg-erro text-white',
  escura: 'border-white/40 text-white',
  marca: 'border-marker bg-marker text-ink',
}

export function Bolha({ letra, estado = 'vazia' }: { letra: string; estado?: Estado }) {
  return (
    <span
      aria-hidden="true"
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 font-display text-sm font-bold transition-colors ${ESTADOS[estado]}`}
    >
      {letra}
    </span>
  )
}

export function Marca({ claro = false }: { claro?: boolean }) {
  return (
    <span className={`font-display text-2xl font-extrabold tracking-tight ${claro ? 'text-white' : 'text-ink'}`}>
      Reforço<span className={`italic ${claro ? 'text-marker' : 'text-brand'}`}>ENEM</span>
    </span>
  )
}

export function Pagina({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-3xl px-4 py-6 md:px-10 md:py-10">{children}</div>
}

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const IcoDashboard = () => (
  <Svg>
    <path d="M4 20V11M10 20V4M16 20v-6M21 20H3" />
  </Svg>
)
export const IcoQuestoes = () => (
  <Svg>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12.5 2.8 2.8L16.5 9.5" />
  </Svg>
)
export const IcoEstudar = () => (
  <Svg>
    <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5z" />
    <path d="M12 6.5v13" />
  </Svg>
)
export const IcoConfig = () => (
  <Svg>
    <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
    <circle cx="16" cy="7" r="2" />
    <circle cx="8" cy="17" r="2" />
  </Svg>
)
export const IcoBusca = () => (
  <Svg>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Svg>
)
export const IcoVoltar = () => (
  <Svg>
    <path d="m15 18-6-6 6-6" />
  </Svg>
)
export const IcoChevron = () => (
  <Svg>
    <path d="m9 18 6-6-6-6" />
  </Svg>
)
export const IcoPlay = () => (
  <Svg>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m10 9 5 3-5 3z" />
  </Svg>
)
export const IcoLeitura = () => (
  <Svg>
    <path d="M5 4h10l4 4v12H5z" />
    <path d="M14 4v5h5M8 13h8M8 17h6" />
  </Svg>
)