'use client'

import { useEffect, useState } from 'react'
import type { Unidade } from '@/content/lp'

/**
 * "Aberto agora" calculado no relógio de São Paulo, não no do visitante.
 *
 * O horário de funcionamento existe no site atual, mas em texto estático: quem
 * abre a página às 19h de um sábado não tem como saber que ninguém vai
 * responder, manda a mensagem e fica no vácuo. Esta é a informação que decide
 * se a pessoa fala agora ou volta depois.
 *
 * Intl com timeZone fixo resolve o caso do paciente que abre o site viajando,
 * ou com o relógio do celular errado — nada aqui depende do fuso do aparelho.
 */

export type Status =
  | { estado: 'indefinido' }
  | { estado: 'aberto'; fecha: string; ultimaHora: boolean }
  | { estado: 'fechado'; abre: string }

const DIAS: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }
const NOMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']

const relogio = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Sao_Paulo',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

function agoraEmSaoPaulo() {
  const partes = Object.fromEntries(relogio.formatToParts(new Date()).map((p) => [p.type, p.value]))
  return {
    dia: DIAS[partes.weekday as string] ?? 0,
    minutos: Number(partes.hour) * 60 + Number(partes.minute),
  }
}

/** 480 → "8h" · 750 → "12h30" */
export function hora(min: number): string {
  const h = Math.floor(min / 60)
  const m = min % 60
  return m ? `${h}h${String(m).padStart(2, '0')}` : `${h}h`
}

export function calcular(u: Unidade, dia: number, minutos: number): Status {
  const hoje = u.agenda[dia]

  if (hoje && minutos >= hoje[0] && minutos < hoje[1]) {
    return { estado: 'aberto', fecha: hora(hoje[1]), ultimaHora: hoje[1] - minutos <= 60 }
  }

  if (hoje && minutos < hoje[0]) {
    return { estado: 'fechado', abre: `hoje às ${hora(hoje[0])}` }
  }

  for (let salto = 1; salto <= 7; salto++) {
    const proximo = (dia + salto) % 7
    const faixa = u.agenda[proximo]
    if (!faixa) continue
    const quando = salto === 1 ? 'amanhã' : NOMES[proximo]
    return { estado: 'fechado', abre: `${quando} às ${hora(faixa[0])}` }
  }

  return { estado: 'indefinido' }
}

/** Relógio de São Paulo, re-lido a cada 30s. `null` até a primeira montagem. */
export function useAgoraSP(): { dia: number; minutos: number } | null {
  const [agora, setAgora] = useState<{ dia: number; minutos: number } | null>(null)

  useEffect(() => {
    const medir = () => setAgora(agoraEmSaoPaulo())
    medir()
    const t = setInterval(medir, 30_000)
    return () => clearInterval(t)
  }, [])

  return agora
}

export function useStatusUnidade(u: Unidade): Status {
  // Começa indefinido de propósito: o HTML estático não pode afirmar "aberto",
  // porque foi gerado no build e seria mentira em metade das visitas.
  const agora = useAgoraSP()
  return agora ? calcular(u, agora.dia, agora.minutos) : { estado: 'indefinido' }
}
