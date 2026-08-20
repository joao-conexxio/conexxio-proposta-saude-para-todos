'use client'

import { useId, useMemo, useState } from 'react'
import { IconeBusca, IconeCheck, IconeFechar, IconeWhatsApp } from '@/components/ui/icons'
import { useUnidade } from '@/components/unidade/contexto'
import { exames, whatsappExame, type Exame } from '@/content/lp'
import { trackCta } from '@/lib/track'

/**
 * A lista de exames com busca.
 *
 * O comportamento real do paciente é chegar com o pedido médico na mão e
 * procurar um nome específico. No site atual isso significa varrer duas colunas
 * a olho; aqui ele digita "carótida" e a lista responde. E o botão de cada
 * linha já abre o WhatsApp com o nome do exame escrito na mensagem, então a
 * equipe recebe o pedido pronto em vez de "oi, vocês fazem exame?".
 */

/** "Carótidas" e "carotidas" precisam achar a mesma linha. */
const semAcento = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

function Destaque({ texto, busca }: { texto: string; busca: string }) {
  if (!busca) return <>{texto}</>
  const i = semAcento(texto).indexOf(semAcento(busca))
  if (i < 0) return <>{texto}</>
  return (
    <>
      {texto.slice(0, i)}
      <mark>{texto.slice(i, i + busca.length)}</mark>
      {texto.slice(i + busca.length)}
    </>
  )
}

function combina(e: Exame, termo: string) {
  const alvo = semAcento(`${e.nome} ${e.desc} ${e.termos}`)
  return termo.split(/\s+/).every((palavra) => alvo.includes(palavra))
}

export function Exames() {
  const { unidade } = useUnidade()
  const [busca, setBusca] = useState('')
  const idCampo = useId()

  const termo = semAcento(busca.trim())

  const grupos = useMemo(
    () =>
      exames.grupos
        .map((g) => ({ ...g, itens: termo ? g.itens.filter((i) => combina(i, termo)) : g.itens }))
        .filter((g) => g.itens.length > 0),
    [termo],
  )

  const total = grupos.reduce((n, g) => n + g.itens.length, 0)

  return (
    <section className="secao secao--papel" id="exames" aria-labelledby="h2-exames">
      <div className="wrap">
        <div className="cabeca cabeca--larga">
          <p className="rotulo">{exames.eyebrow}</p>
          <h2 id="h2-exames">{exames.h2}</h2>
          <p className="lead">{exames.lead}</p>
        </div>

        <div className="busca">
          <IconeBusca className="busca__icone" width={20} height={20} />
          <label className="so-leitor" htmlFor={idCampo}>
            {exames.busca.label}
          </label>
          <input
            id={idCampo}
            className="busca__campo"
            type="search"
            inputMode="search"
            autoComplete="off"
            placeholder={exames.busca.placeholder}
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          {busca && (
            <button
              type="button"
              className="busca__limpar"
              aria-label={exames.busca.limpar}
              onClick={() => setBusca('')}
            >
              <IconeFechar width={20} height={20} />
            </button>
          )}
        </div>

        {/* aria-live: quem usa leitor de tela precisa saber que a lista mudou
            enquanto o foco continua no campo de busca. */}
        <p className="busca__contagem" role="status" aria-live="polite">
          {total === 0
            ? 'Nenhum exame com esse nome'
            : `${total} ${total === 1 ? 'exame' : 'exames'}${termo ? ` ${total === 1 ? 'encontrado' : 'encontrados'}` : ''} · agenda na unidade ${unidade.nome}`}
        </p>

        {total === 0 ? (
          <div className="vazio">
            <h3>{exames.vazio.titulo}</h3>
            <p>{exames.vazio.texto}</p>
            <a
              className="btn btn--acao"
              href={unidade.whatsapp}
              target="_blank"
              rel="noopener"
              onClick={() => trackCta('exame-nao-encontrado')}
            >
              <IconeWhatsApp />
              Perguntar pelo WhatsApp
            </a>
          </div>
        ) : (
          grupos.map((g) => (
            <div className="grupo" key={g.nome}>
              <h3 className="grupo__nome">{g.nome}</h3>
              <ul className="exames">
                {g.itens.map((e) => (
                  <li className="exame" key={e.nome}>
                    <div>
                      <p className="exame__nome">
                        <Destaque texto={e.nome} busca={busca.trim()} />
                      </p>
                      <p className="exame__desc">{e.desc}</p>
                    </div>
                    <a
                      className="exame__cta"
                      href={whatsappExame(unidade, e.nome)}
                      target="_blank"
                      rel="noopener"
                      aria-label={`${exames.cta} ${e.nome} na unidade ${unidade.nome}`}
                      onClick={() => trackCta(`exame-${e.nome}`)}
                    >
                      <IconeWhatsApp width={17} height={17} />
                      {exames.cta}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}

        {total > 0 && (
          <p className="nota">
            <IconeCheck width={18} height={18} />
            <span>{exames.nota}</span>
          </p>
        )}
      </div>
    </section>
  )
}
