import { Reveal } from '@/components/ui/Reveal'
import { sobre } from '@/content/lp'

export function AClinica() {
  return (
    <section className="secao secao--papel" id="a-clinica" aria-labelledby="h2-clinica">
      <div className="wrap">
        <Reveal className="cabeca cabeca--larga">
          <p className="rotulo">{sobre.eyebrow}</p>
          <h2 id="h2-clinica">{sobre.h2}</h2>
          <p className="lead">{sobre.lead}</p>
        </Reveal>

        <Reveal className="principios">
          {sobre.principios.map((p) => (
            <div className="principio" key={p.titulo}>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
