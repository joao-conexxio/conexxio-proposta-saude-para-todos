import { Analytics } from '@/components/chrome/Analytics'
import { Footer } from '@/components/chrome/Footer'
import { Header } from '@/components/chrome/Header'
import { AClinica } from '@/components/sections/AClinica'
import { CtaFinal } from '@/components/sections/CtaFinal'
import { Duvidas } from '@/components/sections/Duvidas'
import { Especialidades } from '@/components/sections/Especialidades'
import { Exames } from '@/components/sections/Exames'
import { Hero } from '@/components/sections/Hero'
import { Unidades } from '@/components/sections/Unidades'
import { BarraFixa } from '@/components/unidade/BarraFixa'
import { ProvedorUnidade } from '@/components/unidade/contexto'

/**
 * A ordem segue a decisão de quem chega buscando atendimento:
 *
 *   onde e quando  →  que clínica é essa  →  tem meu médico?  →  fazem meu
 *   exame?  →  como chego  →  e as dúvidas  →  falar agora.
 *
 * "Onde e quando" vem antes de tudo porque é a única informação que faz alguém
 * desistir na primeira dobra: se a unidade é longe ou está fechada, nada do que
 * vier depois importa. O site atual coloca essa resposta no penúltimo bloco.
 */
export default function Page() {
  return (
    <ProvedorUnidade>
      <Header />

      <main>
        <Hero />
        <AClinica />
        <Especialidades />
        <Exames />
        <Unidades />
        <Duvidas />
        <CtaFinal />
      </main>

      <Footer />
      <BarraFixa />
      <Analytics />
    </ProvedorUnidade>
  )
}
