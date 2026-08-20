'use client'

import { unidades } from '@/content/lp'
import { useUnidade } from './contexto'

/**
 * Dois botões, um estado. Não é um menu: é a chave que sintoniza a página.
 *
 * `aria-pressed` em vez de radiogroup porque a escolha tem efeito imediato no
 * conteúdo ao redor — o leitor de tela anuncia "ativado", que é o que acontece.
 */
export function SeletorUnidade({
  rotulo,
  variante = '',
}: {
  rotulo: string
  variante?: '' | 'papel'
}) {
  const { unidade, escolher } = useUnidade()

  return (
    <div className={`seletor${variante ? ` seletor--${variante}` : ''}`}>
      <span className="seletor__rotulo" id="rotulo-unidade">
        {rotulo}
      </span>
      <div className="seletor__grupo" role="group" aria-labelledby="rotulo-unidade">
        {unidades.map((u) => (
          <button
            key={u.id}
            type="button"
            className="seletor__op"
            aria-pressed={u.id === unidade.id}
            onClick={() => escolher(u.id)}
          >
            {u.nome}
          </button>
        ))}
      </div>
    </div>
  )
}
