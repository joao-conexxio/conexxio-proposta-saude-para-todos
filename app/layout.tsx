import type { Metadata, Viewport } from 'next'
import { Big_Shoulders, DM_Mono, Instrument_Sans } from 'next/font/google'
import { buildJsonLd } from '@/content/schema'
import { negocio, site } from '@/content/lp'
import { asset } from '@/lib/asset'
import './globals.css'

/**
 * Auto-hospedadas pelo next/font: nenhuma requisição a fonts.gstatic.com
 * bloqueando a pintura, e o H1 desta página é o elemento de LCP.
 *
 * Big Shoulders foi desenhada para sinalização urbana. Sendo condensada, deixa
 * a manchete grande sem estourar quatro linhas num celular de 360px — o oposto
 * do que acontece com uma grotesca larga nesse corpo.
 */
const display = Big_Shoulders({
  subsets: ['latin', 'latin-ext'],
  // Variável nos dois eixos: `wght` para o peso e `opsz` para o tamanho óptico.
  // No opsz padrão (14) a família tem proporções de texto corrido; os títulos
  // pedem o desenho de placa, que só aparece perto de 60. Ver globals.css.
  weight: 'variable',
  axes: ['opsz'],
  variable: '--font-display',
  display: 'swap',
})
const corpo = Instrument_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-corpo',
  display: 'swap',
})
const dado = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dado',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: site.title,
  description: site.description,
  alternates: { canonical: site.url },
  // A proposta não pode disputar busca com o site real da clínica nem se passar
  // por ele. noindex/nofollow em toda página, mais Disallow no robots.txt.
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: negocio.nome,
    url: site.url,
    title: site.title,
    description: site.description,
  },
  icons: {
    icon: [{ url: asset('/brand/simbolo-180.png'), type: 'image/png' }],
    apple: asset('/brand/simbolo-180.png'),
  },
}

export const viewport: Viewport = {
  themeColor: '#0B1533',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: o script inline abaixo acrescenta a classe `js`
    // ao <html> antes da hidratação, então o className do cliente diverge do
    // que veio do servidor. É a divergência esperada.
    <html
      lang="pt-BR"
      className={`${display.variable} ${corpo.variable} ${dado.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marca o documento como "tem JS" antes da primeira pintura: todo o CSS
            de entrada está atrás de `.js`, então sem JavaScript a página nasce
            visível em vez de ficar em branco. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
