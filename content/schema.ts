import { especialidades, exames, faq, negocio, site, unidades } from './lp'

/**
 * JSON-LD derivado de content/lp.ts.
 *
 * Duas `MedicalClinic`, uma por unidade, porque são dois estabelecimentos com
 * endereço, telefone e horário próprios — modelar como uma organização só faria
 * o Google receber um endereço que metade dos pacientes não usa.
 *
 * O FAQPage sai das mesmas perguntas que a página mostra. Nada aqui é digitado
 * duas vezes: se a resposta muda na tela, muda no schema.
 *
 * Cuidado deliberado: a proposta é `noindex`, então este bloco existe para o
 * cliente ver o que passa a ser publicado — não para ranquear a demonstração.
 */

const DIAS_UTEIS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

const hhmm = (min: number) =>
  `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`

export function buildJsonLd() {
  const clinicas = unidades.map((u) => {
    const semana = u.agenda[1]!
    const sabado = u.agenda[6]!

    return {
      '@type': 'MedicalClinic',
      '@id': `${site.url}#${u.id}`,
      name: `${negocio.nome} — Unidade ${u.nome}`,
      alternateName: negocio.nomeCurto,
      url: site.url,
      image: site.logo,
      logo: site.logo,
      description: `Clínica popular em ${u.bairro}, Zona Leste de São Paulo. Consultas particulares e exames de cardiologia e ultrassonografia, sem necessidade de plano de saúde.`,
      slogan: negocio.tagline,
      email: negocio.email,
      telephone: u.telefones.map((t) => `+${t.numero}`),
      priceRange: '$',
      currenciesAccepted: 'BRL',
      address: {
        '@type': 'PostalAddress',
        streetAddress: u.endereco,
        addressLocality: 'São Paulo',
        addressRegion: 'SP',
        addressCountry: 'BR',
      },
      areaServed: { '@type': 'City', name: 'São Paulo' },
      sameAs: [negocio.instagram, negocio.facebook],
      hasMap: u.mapa,
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: DIAS_UTEIS,
          opens: hhmm(semana[0]),
          closes: hhmm(semana[1]),
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Saturday',
          opens: hhmm(sabado[0]),
          closes: hhmm(sabado[1]),
        },
      ],
      availableService: [
        ...especialidades.itens.map((e) => ({
          '@type': 'MedicalTherapy',
          name: `Consulta em ${e.nome}`,
        })),
        ...exames.grupos.flatMap((g) =>
          g.itens.map((i) => ({
            '@type': 'MedicalTest',
            name: i.nome,
            description: i.desc,
          })),
        ),
      ],
      employee: {
        '@type': 'Physician',
        name: negocio.responsavel.nome,
        identifier: negocio.responsavel.crm,
        jobTitle: 'Responsável técnico',
      },
    }
  })

  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...clinicas,
      {
        '@type': 'WebPage',
        '@id': `${site.url}#webpage`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: 'pt-BR',
        about: { '@id': `${site.url}#${unidades[0].id}` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${site.url}#faq`,
        mainEntity: faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.schemaAnswer },
        })),
      },
    ],
  }
}
