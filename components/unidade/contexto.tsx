'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { unidades, type Unidade } from '@/content/lp'

/**
 * A unidade escolhida é o estado central da página.
 *
 * O site atual pede essa escolha logo no primeiro parágrafo e depois a esquece:
 * endereço, telefone e horário aparecem duplicados em todas as seções. Aqui a
 * escolha é feita uma vez e sintoniza a página inteira — placa do topo, botão
 * de cada exame, barra fixa do celular.
 *
 * A escolha fica no localStorage: quem já disse "Itaim Paulista" não precisa
 * dizer de novo na próxima visita. Também aceita `?unidade=itaim-paulista`,
 * para que um anúncio ou um QR Code na porta da unidade já abra o site certo.
 */

const CHAVE = 'spt.unidade'

type Contexto = {
  unidade: Unidade
  escolher: (id: string) => void
  /** false até a preferência salva ser lida — evita divergência de hidratação. */
  pronto: boolean
}

const UnidadeCtx = createContext<Contexto | null>(null)

export function ProvedorUnidade({ children }: { children: React.ReactNode }) {
  const [id, setId] = useState(unidades[0].id)
  const [pronto, setPronto] = useState(false)

  useEffect(() => {
    const valido = (v: string | null) => (v && unidades.some((u) => u.id === v) ? v : null)

    let inicial: string | null = null
    try {
      inicial = valido(new URLSearchParams(window.location.search).get('unidade'))
      if (!inicial) inicial = valido(window.localStorage.getItem(CHAVE))
    } catch {
      // Safari em navegação privada bloqueia o storage. Segue com o padrão.
    }

    if (inicial) setId(inicial)
    setPronto(true)
  }, [])

  const escolher = useCallback((novo: string) => {
    setId(novo)
    try {
      window.localStorage.setItem(CHAVE, novo)
    } catch {
      /* idem */
    }
  }, [])

  const valor = useMemo<Contexto>(
    () => ({ unidade: unidades.find((u) => u.id === id) ?? unidades[0], escolher, pronto }),
    [id, escolher, pronto],
  )

  return <UnidadeCtx.Provider value={valor}>{children}</UnidadeCtx.Provider>
}

export function useUnidade(): Contexto {
  const ctx = useContext(UnidadeCtx)
  if (!ctx) throw new Error('useUnidade precisa estar dentro de <ProvedorUnidade>')
  return ctx
}
