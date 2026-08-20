'use client'

import { IconeLocal, IconeRelogio, IconeSeta, IconeTelefone, IconeWhatsApp } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { useUnidade } from '@/components/unidade/contexto'
import { negocio, secaoUnidades, unidades } from '@/content/lp'
import { trackCta } from '@/lib/track'

export function Unidades() {
  const { unidade, escolher } = useUnidade()

  return (
    <section className="secao secao--branco" id="unidades" aria-labelledby="h2-unidades">
      <div className="wrap">
        <Reveal className="cabeca cabeca--larga">
          <p className="rotulo">{secaoUnidades.eyebrow}</p>
          <h2 id="h2-unidades">{secaoUnidades.h2}</h2>
          <p className="lead">{secaoUnidades.lead}</p>
        </Reveal>

        <Reveal className="unidades">
          {unidades.map((u) => {
            const ativa = u.id === unidade.id
            return (
              <article className="unidade" key={u.id} data-ativa={ativa ? '1' : '0'}>
                <div className="unidade__topo">
                  <h3 className="unidade__nome">{u.nome}</h3>
                  {ativa ? (
                    <span className="unidade__marca">Sua unidade</span>
                  ) : (
                    <button type="button" className="unidade__marca" onClick={() => escolher(u.id)}>
                      Escolher esta
                    </button>
                  )}
                </div>

                <div className="unidade__corpo">
                  <div className="dado">
                    <IconeLocal width={20} height={20} />
                    <div>
                      <p>{u.endereco}</p>
                      <p className="placa__ref">
                        {u.referencia} · {u.cidade}
                      </p>
                      <a className="link-mapa" href={u.mapa} target="_blank" rel="noopener">
                        {secaoUnidades.verMapa}
                        <IconeSeta width={16} height={16} />
                      </a>
                    </div>
                  </div>

                  <div className="dado">
                    <IconeRelogio width={20} height={20} />
                    <div className="dado__tabela">
                      {u.horarios.map((h) => (
                        <div className="dado__linha" key={h.dias}>
                          <span>{h.dias}</span>
                          <span>{h.faixa}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="dado">
                    <IconeTelefone width={20} height={20} />
                    <div>
                      {u.telefones.map((t) => (
                        <a className="dado__tel" key={t.numero} href={`tel:+${t.numero}`}>
                          {t.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="unidade__acoes">
                  <a
                    className="btn btn--acao btn--bloco"
                    href={u.whatsapp}
                    target="_blank"
                    rel="noopener"
                    onClick={() => trackCta(`unidades-${u.id}`)}
                  >
                    <IconeWhatsApp />
                    {secaoUnidades.agendar}
                  </a>
                </div>
              </article>
            )
          })}
        </Reveal>

        <p className="contato">
          <span>E-mail para as duas unidades</span>
          <a href={`mailto:${negocio.email}`}>{negocio.email}</a>
        </p>
      </div>
    </section>
  )
}
