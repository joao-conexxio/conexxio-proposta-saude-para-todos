'use client'

import { IconeRelogio, IconeSeta, IconeTelefone, IconeWhatsApp } from '@/components/ui/icons'
import { secaoUnidades } from '@/content/lp'
import { useAgoraSP, useStatusUnidade } from '@/hooks/useStatusUnidade'
import { trackCta } from '@/lib/track'
import { useUnidade } from './contexto'

/**
 * A placa da unidade escolhida.
 *
 * Concentra o que a pessoa precisa para decidir se fala agora: se está aberto,
 * até que horas, onde fica e para qual número ligar. O site atual tem tudo
 * isso, espalhado por três seções e duplicado nas duas unidades.
 *
 * A faixa de status é a única parte da página que muda sozinha, e por isso é
 * também a única que não pode existir no HTML estático: até o relógio ser lido
 * no cliente ela mostra a faixa de horário, sem afirmar nada.
 */
export function Placa() {
  const { unidade } = useUnidade()
  const status = useStatusUnidade(unidade)
  const agora = useAgoraSP()

  // Qual linha da tabela de horários corresponde a hoje: seg–sex, sábado ou domingo.
  const linhaDeHoje = agora === null ? -1 : agora.dia === 0 ? 2 : agora.dia === 6 ? 1 : 0

  return (
    <div className="placa">
      <p className="placa__status" data-estado={status.estado}>
        <span className="placa__ponto" aria-hidden />
        {status.estado === 'aberto' && (
          <>
            <b>Aberto agora</b>
            <span>
              {status.ultimaHora ? 'fecha em breve, às ' : 'fecha às '}
              {status.fecha}
            </span>
          </>
        )}
        {status.estado === 'fechado' && (
          <>
            <b>Fechado</b>
            <span>abre {status.abre}</span>
          </>
        )}
        {status.estado === 'indefinido' && <span>Atendimento de segunda a sábado</span>}
      </p>

      <div className="placa__corpo">
        <p className="placa__nome">Unidade {unidade.nome}</p>
        <p className="placa__endereco">{unidade.endereco}</p>
        <p className="placa__ref">
          {unidade.referencia} · {unidade.cidade}
        </p>
        <a className="link-mapa" href={unidade.mapa} target="_blank" rel="noopener">
          {secaoUnidades.verMapa}
          <IconeSeta width={16} height={16} />
        </a>

        <div className="placa__linhas">
          <div className="dado">
            <IconeRelogio width={20} height={20} />
            <div className="dado__tabela">
              {unidade.horarios.map((h, i) => (
                <div key={h.dias} className="dado__linha" data-hoje={i === linhaDeHoje ? '1' : undefined}>
                  <span className="dado__dia">{h.dias}</span>
                  <span>{h.faixa}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="dado">
            <IconeTelefone width={20} height={20} />
            <div>
              {unidade.telefones.map((t) => (
                <a key={t.numero} className="dado__tel" href={`tel:+${t.numero}`}>
                  {t.display}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* id: sentinela da barra fixa do celular. A barra entra exatamente quando
            este botão sai da tela, nunca antes — duas vezes a mesma ação visível
            ao mesmo tempo é ruído numa tela de 390px. */}
        <div className="placa__acoes" id="gatilho-barra">
          <a
            className="btn btn--acao btn--bloco"
            href={unidade.whatsapp}
            target="_blank"
            rel="noopener"
            onClick={() => trackCta(`placa-${unidade.id}`)}
          >
            <IconeWhatsApp />
            {secaoUnidades.agendar}
          </a>
        </div>
      </div>
    </div>
  )
}
