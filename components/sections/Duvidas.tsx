import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { faq } from '@/content/lp'

/**
 * `<details>` nativo: acessível por teclado, sem uma linha de JavaScript.
 * As mesmas perguntas alimentam o FAQPage do JSON-LD (ver content/schema.ts),
 * então não existe versão do texto que só o Google lê.
 */
export function Duvidas() {
  return (
    <section className="secao secao--papel" id="duvidas" aria-labelledby="h2-duvidas">
      <div className="wrap wrap--estreito">
        <Reveal className="cabeca cabeca--larga">
          <p className="rotulo">{faq.eyebrow}</p>
          <h2 id="h2-duvidas">{faq.h2}</h2>
        </Reveal>

        <Reveal className="faq">
          {faq.items.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <i aria-hidden />
              </summary>
              <div className="faq__r">
                {item.answer.map((p, i) => (
                  <p key={i}>
                    <RichText text={p} />
                  </p>
                ))}
              </div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
