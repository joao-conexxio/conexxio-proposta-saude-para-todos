'use client'

import { useEffect, useState } from 'react'
import { IconeFacebook, IconeInstagram } from '@/components/ui/icons'
import { asset } from '@/lib/asset'
import { negocio, proposta, rodape, unidades } from '@/content/lp'

export function Footer() {
  // O export é estático; o ano do build se corrige no cliente na virada.
  const [ano, setAno] = useState(2026)
  useEffect(() => setAno(new Date().getFullYear()), [])

  return (
    <footer className="rodape">
      <div className="wrap">
        <div className="rodape__grid">
          <div>
            {/* A logo é azul e verde sobre transparente: sobre o rodapé escuro
                ela vai numa placa branca, em vez de ser invertida por filtro. */}
            <span className="rodape__placa">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset('/brand/logo.webp')} alt={negocio.nome} width={900} height={204} />
            </span>
            <p>{rodape.tagline}</p>
          </div>

          {unidades.map((u) => (
            <div key={u.id}>
              <h3>{u.nome}</h3>
              <p>{u.endereco}</p>
              <p>{u.cidade}</p>
              <ul style={{ marginTop: '.5rem' }}>
                {u.telefones.map((t) => (
                  <li key={t.numero}>
                    <a href={`tel:+${t.numero}`}>{t.display}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3>{rodape.redes}</h3>
            <div className="rodape__redes">
              <a href={negocio.instagram} target="_blank" rel="noopener" aria-label="Instagram da clínica">
                <IconeInstagram />
              </a>
              <a href={negocio.facebook} target="_blank" rel="noopener" aria-label="Facebook da clínica">
                <IconeFacebook />
              </a>
            </div>
            <p style={{ marginTop: '1rem' }}>
              <a href={`mailto:${negocio.email}`}>{negocio.email}</a>
            </p>
          </div>
        </div>

        <div className="rodape__legal">
          <span>
            © {ano} {negocio.nome}. {rodape.direitos}
          </span>
          <span>
            Responsável técnico: {negocio.responsavel.nome} · {negocio.responsavel.crm}
          </span>
          <span className="rodape__proposta">
            {proposta.aviso} — {proposta.autoria}
          </span>
        </div>
      </div>
    </footer>
  )
}
