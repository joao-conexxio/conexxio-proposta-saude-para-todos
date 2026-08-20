'use client'

import Script from 'next/script'
import { useEffect } from 'react'
import { trackScroll, trackSecao } from '@/lib/track'

/**
 * IDs vêm de variáveis de ambiente e são embutidos no build. Sem elas, nenhum
 * script é carregado: a página não fica mais pesada nem instala cookie nenhum
 * enquanto você não decidir ligar.
 */
const CLARITY = process.env.NEXT_PUBLIC_CLARITY_ID
const GA4 = process.env.NEXT_PUBLIC_GA4_ID

/** Marcos de rolagem. Poucos e espaçados: o que interessa é a forma da queda. */
const MARCOS = [25, 50, 75, 100]

/** Seções cuja visualização vale como degrau de funil. */
const SECOES = ['a-clinica', 'especialidades', 'exames', 'unidades', 'duvidas', 'contato']

export function Analytics() {
  useEffect(() => {
    // --- Profundidade de rolagem ---------------------------------------
    const vistos = new Set<number>()
    let agendado = false

    const medir = () => {
      agendado = false
      const alcance = document.documentElement.scrollHeight - window.innerHeight
      if (alcance <= 0) return
      const pct = ((window.scrollY + window.innerHeight) / document.documentElement.scrollHeight) * 100
      for (const m of MARCOS) {
        if (pct >= m && !vistos.has(m)) {
          vistos.add(m)
          trackScroll(m)
        }
      }
    }
    const aoRolar = () => {
      if (agendado) return
      agendado = true
      requestAnimationFrame(medir)
    }

    medir()
    window.addEventListener('scroll', aoRolar, { passive: true })

    // --- Seções vistas ---------------------------------------------------
    // Só conta quando metade da seção entrou na tela: passar batido rolando
    // rápido não é "ter visto". Cada seção dispara uma única vez.
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue
          trackSecao(e.target.id)
          io.unobserve(e.target)
        }
      },
      { threshold: 0.5 },
    )
    for (const id of SECOES) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }

    return () => {
      window.removeEventListener('scroll', aoRolar)
      io.disconnect()
    }
  }, [])

  return (
    <>
      {CLARITY && (
        // Mapa de calor, gravação de sessão e rolagem. `afterInteractive` deixa
        // a página pintar primeiro: o H1 é o elemento de LCP.
        //
        // O id NÃO pode ser "clarity". Elementos com id viram propriedade global,
        // então <script id="clarity"> faz window.clarity apontar para o próprio
        // elemento. O snippet faz `window.clarity = window.clarity || fn` e,
        // encontrando o elemento ali, nunca instala a função: o Clarity fica
        // quebrado em silêncio. Mesma armadilha vale para qualquer id igual ao
        // nome de uma global.
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY}");`}
        </Script>
      )}

      {GA4 && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('js',new Date());gtag('config','${GA4}');`}
          </Script>
        </>
      )}
    </>
  )
}
