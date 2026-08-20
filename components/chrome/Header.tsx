'use client'

import { useEffect, useState } from 'react'
import { IconeFechar, IconeMenu, IconeWhatsApp } from '@/components/ui/icons'
import { useUnidade } from '@/components/unidade/contexto'
import { asset } from '@/lib/asset'
import { nav, negocio } from '@/content/lp'
import { trackCta } from '@/lib/track'

export function Header() {
  const { unidade } = useUnidade()
  const [aberto, setAberto] = useState(false)
  const [fixo, setFixo] = useState(false)

  useEffect(() => {
    const aoRolar = () => setFixo(window.scrollY > 12)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  useEffect(() => {
    if (!aberto) return
    const aoTeclar = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [aberto])

  return (
    <header className="hdr" data-fixo={fixo ? '1' : '0'}>
      <div className="wrap hdr__in">
        <a className="hdr__logo" href="#topo" aria-label={`${negocio.nome}, ir para o início`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- export estático:
              um <img> direto evita o wrapper do next/image e uma requisição a mais. */}
          <img src={asset('/brand/logo.webp')} alt={negocio.nome} width={900} height={204} />
        </a>

        <nav className="nav" aria-label="Navegação principal">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="btn btn--acao hdr__acao"
          href={unidade.whatsapp}
          target="_blank"
          rel="noopener"
          onClick={() => trackCta(`header-${unidade.id}`)}
        >
          <IconeWhatsApp />
          Agendar
        </a>

        <button
          className="hdr__menu"
          type="button"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          aria-controls="menu-mobile"
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? <IconeFechar /> : <IconeMenu />}
        </button>
      </div>

      {aberto && (
        <nav className="gaveta" id="menu-mobile" aria-label="Navegação" onClick={() => setAberto(false)}>
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
