'use client'

import { useEffect, useState } from 'react'
import { IconeWhatsApp } from '@/components/ui/icons'
import { useStatusUnidade } from '@/hooks/useStatusUnidade'
import { trackCta } from '@/lib/track'
import { useUnidade } from './contexto'

/**
 * Barra de ação fixa, só no celular.
 *
 * A regra é uma só: o botão de agendar está sempre a um toque, e a barra sai de
 * cena exatamente enquanto o botão da placa está na tela. Sem isso, num aparelho
 * de 390px as duas ações idênticas apareceriam empilhadas na mesma dobra.
 */
export function BarraFixa() {
  const { unidade } = useUnidade()
  const status = useStatusUnidade(unidade)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const alvo = document.getElementById('gatilho-barra')
    if (!alvo || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setVisivel(!e.isIntersecting), { threshold: 0 })
    io.observe(alvo)
    return () => io.disconnect()
  }, [])

  const legenda =
    status.estado === 'aberto'
      ? `Aberto · fecha às ${status.fecha}`
      : status.estado === 'fechado'
        ? `Fechado · abre ${status.abre}`
        : 'Segunda a sábado'

  return (
    <div className="barra" data-visivel={visivel ? '1' : '0'} aria-hidden={!visivel}>
      <div className="barra__info">
        <p className="barra__nome">Unidade {unidade.nome}</p>
        <p className="barra__status" data-estado={status.estado}>
          {legenda}
        </p>
      </div>
      <a
        className="btn btn--acao"
        href={unidade.whatsapp}
        target="_blank"
        rel="noopener"
        tabIndex={visivel ? undefined : -1}
        onClick={() => trackCta(`barra-${unidade.id}`)}
      >
        <IconeWhatsApp />
        Agendar
      </a>
    </div>
  )
}
