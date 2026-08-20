import { IconeEspecialidade } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { especialidades } from '@/content/lp'

/**
 * Diretório, não grade de cards.
 *
 * O que a pessoa procura aqui é "tem o médico que eu preciso?", e uma lista com
 * uma linha de contexto por especialidade responde isso mais rápido do que sete
 * caixas com um ícone e um nome — que é o que o site atual mostra.
 */
export function Especialidades() {
  return (
    <section className="secao secao--branco" id="especialidades" aria-labelledby="h2-esp">
      <div className="wrap">
        <Reveal className="cabeca cabeca--larga">
          <p className="rotulo">{especialidades.eyebrow}</p>
          <h2 id="h2-esp">{especialidades.h2}</h2>
          <p className="lead">{especialidades.lead}</p>
        </Reveal>

        <Reveal as="ul" className="diretorio">
          {especialidades.itens.map((e) => (
            <li key={e.nome}>
              <div className="diretorio__item">
                <span className="diretorio__icone">
                  <IconeEspecialidade nome={e.icone} width={24} height={24} />
                </span>
                <div>
                  <p className="diretorio__nome">{e.nome}</p>
                  <p className="diretorio__quando">{e.quando}</p>
                </div>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
