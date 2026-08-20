'use client'

import { IconeWhatsApp } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { ctaFinal, negocio, unidades } from '@/content/lp'
import { useStatusUnidade } from '@/hooks/useStatusUnidade'
import { trackCta } from '@/lib/track'
import type { Unidade } from '@/content/lp'

function Cartao({ u }: { u: Unidade }) {
  const status = useStatusUnidade(u)

  return (
    <div className="cta__cartao">
      <h3>{u.nome}</h3>
      <p>
        {u.endereco} · {u.telefones[0].display}
      </p>
      <p className="barra__status" data-estado={status.estado}>
        {status.estado === 'aberto' && `Aberto agora · fecha às ${status.fecha}`}
        {status.estado === 'fechado' && `Fechado · abre ${status.abre}`}
        {status.estado === 'indefinido' && 'Segunda a sábado'}
      </p>
      <a
        className="btn btn--acao btn--bloco"
        href={u.whatsapp}
        target="_blank"
        rel="noopener"
        onClick={() => trackCta(`final-${u.id}`)}
      >
        <IconeWhatsApp />
        {ctaFinal.botao}
      </a>
    </div>
  )
}

export function CtaFinal() {
  return (
    <section className="secao secao--tinta cta" id="contato" aria-labelledby="h2-cta">
      <div className="wrap cta__in">
        <Reveal className="cabeca cabeca--larga">
          <p className="rotulo">{ctaFinal.eyebrow}</p>
          <h2 id="h2-cta">{ctaFinal.h2}</h2>
          <p className="lead">{ctaFinal.lead}</p>
        </Reveal>

        <Reveal className="cta__cartoes">
          {unidades.map((u) => (
            <Cartao key={u.id} u={u} />
          ))}
        </Reveal>

        <p className="cta__email">
          <span>{ctaFinal.ou}</span>
          <a href={`mailto:${negocio.email}`}>{negocio.email}</a>
        </p>
      </div>
    </section>
  )
}
