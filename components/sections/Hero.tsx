import type { CSSProperties } from 'react'
import { IconeCheck } from '@/components/ui/icons'
import { Placa } from '@/components/unidade/Placa'
import { SeletorUnidade } from '@/components/unidade/SeletorUnidade'
import { hero } from '@/content/lp'

const atraso = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function Hero() {
  return (
    <section className="hero" id="topo" aria-labelledby="h1">
      <div className="wrap hero__in">
        <div className="hero__grid">
          <div>
            <h1 id="h1" className="carga">
              {hero.h1[0]}
              <em>{hero.h1[1]}</em>
              {hero.h1[2]}
            </h1>
            <p className="lead hero__lead carga" style={atraso(120)}>
              {hero.lead}
            </p>
          </div>

          {/* A escolha da unidade e a placa são a mesma decisão, então ficam
              coladas: escolher lá em cima muda tudo o que está logo abaixo. */}
          <div className="carga" style={atraso(240)}>
            <SeletorUnidade rotulo={hero.rotulo} />
            <Placa />
          </div>
        </div>

        <ul className="selos carga" style={atraso(360)}>
          {hero.selos.map((s) => (
            <li key={s}>
              <IconeCheck width={18} height={18} />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
