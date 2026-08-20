import type { SVGProps } from 'react'

/**
 * Ícones desenhados aqui, em traço de 1.6 sobre grade de 24 — nenhuma
 * biblioteca, nenhuma requisição. O traço é o mesmo em todos para que a linha
 * dos cards de especialidade tenha peso visual constante.
 */

type P = SVGProps<SVGSVGElement>

function Traco({ children, ...p }: P & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={22}
      height={22}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      {...p}
    >
      {children}
    </svg>
  )
}

/* --- utilitários ---------------------------------------------------------- */

export const IconeWhatsApp = (p: P) => (
  <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden focusable="false" {...p}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.76.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.28.86 5.84 2.42a8.2 8.2 0 0 1 2.42 5.83c0 4.55-3.7 8.24-8.26 8.24a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.25 8.24-8.25Zm-3.2 4.1c-.15 0-.4.06-.61.28-.2.22-.8.78-.8 1.9s.83 2.2.94 2.36c.11.15 1.6 2.44 3.87 3.42.54.23.96.37 1.29.48.54.17 1.03.15 1.42.09.43-.07 1.34-.55 1.53-1.08.19-.53.19-.99.13-1.08-.05-.1-.2-.15-.42-.26-.22-.11-1.34-.66-1.55-.74-.2-.07-.36-.1-.51.11-.15.22-.58.73-.71.88-.13.15-.26.17-.49.06-.22-.11-.94-.35-1.8-1.11-.66-.59-1.11-1.32-1.24-1.54-.13-.23-.01-.35.1-.46.1-.1.22-.26.33-.39.1-.13.14-.22.21-.37.08-.15.04-.28-.02-.39-.05-.11-.5-1.23-.68-1.68-.18-.44-.37-.38-.51-.39h-.44Z" />
  </svg>
)

export const IconeLocal = (p: P) => (
  <Traco {...p}>
    <path d="M12 21.2c3.9-4 6.4-7 6.4-10.4a6.4 6.4 0 1 0-12.8 0c0 3.4 2.5 6.5 6.4 10.4Z" />
    <circle cx="12" cy="10.6" r="2.5" />
  </Traco>
)

export const IconeRelogio = (p: P) => (
  <Traco {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.4V12l3 1.8" />
  </Traco>
)

export const IconeTelefone = (p: P) => (
  <Traco {...p}>
    <path d="M6.4 3.5h3l1.5 3.8-1.9 1.4a11.5 11.5 0 0 0 5.3 5.3l1.4-1.9 3.8 1.5v3a1.9 1.9 0 0 1-2.1 1.9C10.6 17.9 6.1 13.4 4.5 5.6A1.9 1.9 0 0 1 6.4 3.5Z" />
  </Traco>
)

export const IconeEmail = (p: P) => (
  <Traco {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="2" />
    <path d="m3.8 6.7 8.2 6 8.2-6" />
  </Traco>
)

export const IconeBusca = (p: P) => (
  <Traco {...p}>
    <circle cx="10.8" cy="10.8" r="6.3" />
    <path d="m15.4 15.4 4.1 4.1" />
  </Traco>
)

export const IconeSeta = (p: P) => (
  <Traco {...p}>
    <path d="M4.5 12h14" />
    <path d="m13 6.5 5.5 5.5-5.5 5.5" />
  </Traco>
)

export const IconeCheck = (p: P) => (
  <Traco {...p}>
    <path d="m4.8 12.6 4.6 4.6L19.2 7.4" />
  </Traco>
)

export const IconeMenu = (p: P) => (
  <Traco {...p} width={24} height={24}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Traco>
)

export const IconeFechar = (p: P) => (
  <Traco {...p} width={24} height={24}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Traco>
)

export const IconeInstagram = (p: P) => (
  <Traco {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
  </Traco>
)

export const IconeFacebook = (p: P) => (
  <svg viewBox="0 0 24 24" width={22} height={22} fill="currentColor" aria-hidden focusable="false" {...p}>
    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H16.7V3.6c-.3 0-1.3-.13-2.45-.13-2.42 0-4.08 1.48-4.08 4.2v2.34H7.5V13h2.67v8h3.33Z" />
  </svg>
)

/* --- especialidades ------------------------------------------------------- */

const especiais: Record<string, React.ReactNode> = {
  estetoscopio: (
    <>
      <path d="M5.5 3v5.5a4.5 4.5 0 0 0 9 0V3" />
      <circle cx="5.5" cy="3" r="1.2" />
      <circle cx="14.5" cy="3" r="1.2" />
      <path d="M10 13.2v2.4a4.2 4.2 0 0 0 8.4 0v-1.3" />
      <circle cx="18.4" cy="11.8" r="2.2" />
    </>
  ),
  coracao: (
    <>
      <path d="M12 20.3 4.8 13a4.9 4.9 0 0 1 7-6.9l.2.2.2-.2a4.9 4.9 0 0 1 7 6.9Z" />
      <path d="M4.9 12.6h3.4l1.4-2.4 1.9 4.2 1.5-2.6h5.9" />
    </>
  ),
  ginecologia: (
    <>
      <circle cx="12" cy="8.6" r="5.1" />
      <path d="M12 13.7V21M8.8 17.9h6.4" />
    </>
  ),
  geriatria: (
    <>
      <circle cx="10.4" cy="4.4" r="2.1" />
      <path d="M10.4 8v5.6l-2.3 7.6M10.4 13.6l3.2 2.9v5.1" />
      <path d="M17.4 9.4V21" />
      <path d="M15.9 9.4h2.6" />
    </>
  ),
  mente: (
    <>
      <path d="M19.4 11.4a7.4 7.4 0 1 0-12.2 5.7V21h7.4v-2.6a7.4 7.4 0 0 0 4.8-7Z" />
      <path d="M15 9.6a3.2 3.2 0 1 0-4.8 4.1c.9.7 2.2.5 2.7-.4.4-.8 0-1.7-.8-1.9" />
    </>
  ),
  nutricao: (
    <>
      <path d="M12 8.6c-.8-1.7-2.4-2.5-4-1.9-1.8.7-3 2.6-3 4.9C5 15.6 8 20 10.4 20c.8 0 1.1-.5 1.6-.5s.8.5 1.6.5c2.4 0 5.4-4.4 5.4-8.4 0-2.3-1.2-4.2-3-4.9-1.6-.6-3.2.2-4 1.9Z" />
      <path d="M12 8.6V6.2A2.7 2.7 0 0 1 14.7 3.5" />
    </>
  ),
  fisioterapia: (
    <>
      <circle cx="13.6" cy="4.3" r="2.1" />
      <path d="M13.6 7.4v4.4l3.6 2.7M13.6 11.8 9.9 14l1.1 4.9M9.9 14 5.9 12.2M14.6 21l-2.6-3" />
    </>
  ),
}

export function IconeEspecialidade({ nome, ...p }: P & { nome: string }) {
  return <Traco {...p}>{especiais[nome] ?? especiais.estetoscopio}</Traco>
}
