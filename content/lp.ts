/**
 * Conteúdo da proposta de site da Clínica Popular Saúde para Todos.
 *
 * Tudo o que é texto, telefone, endereço e horário mora aqui. Os componentes
 * não guardam copy: trocar uma frase ou um horário é editar este arquivo.
 *
 * O levantamento que originou cada dado está em content/brief.md, com a fonte.
 * Regra da proposta: nada aqui pode afirmar o que não foi apurado — não há
 * preço, forma de pagamento nem prazo de resultado inventado.
 */

const PAGES = 'https://joao-conexxio.github.io'
const BASE = '/conexxio-proposta-saude-para-todos'

export const site = {
  origin: PAGES,
  url: `${PAGES}${BASE}/`,
  title: 'Clínica Popular Saúde para Todos · Consulta e exame sem plano de saúde',
  description:
    'Clínica popular na Zona Leste de São Paulo. Consultas particulares e exames de cardiologia e ultrassom em São Mateus e Itaim Paulista, de segunda a sábado. Agendamento pelo WhatsApp.',
  logo: `${PAGES}${BASE}/brand/simbolo-180.png`,
}

export const negocio = {
  nome: 'Clínica Popular Saúde para Todos',
  nomeCurto: 'Saúde para Todos',
  tagline: 'Saúde de qualidade ao alcance de todos.',
  email: 'saude_paratodos@outlook.com',
  instagram: 'https://www.instagram.com/popularsaudeparatodos/',
  facebook: 'https://www.facebook.com/popularsaudeparatodos',
  responsavel: {
    nome: 'Dr. Carlos Ricardo Bartra San Martin',
    crm: 'CRM 121896',
  },
}

/* ==========================================================================
   UNIDADES
   `agenda` é a versão em minutos usada para calcular "aberto agora"; `horarios`
   é a versão que a pessoa lê. As duas saem da mesma fonte e precisam bater.
   ========================================================================== */

export type Unidade = {
  id: string
  nome: string
  bairro: string
  endereco: string
  referencia: string
  cidade: string
  mapa: string
  telefones: { display: string; numero: string }[]
  whatsapp: string
  horarios: { dias: string; faixa: string }[]
  /** domingo=0 … sábado=6. [abertura, fechamento] em minutos desde a meia-noite. */
  agenda: (readonly [number, number] | null)[]
}

const h = (hora: number, min = 0) => hora * 60 + min

function wa(numero: string, texto: string) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`
}

export const unidades: Unidade[] = [
  {
    id: 'sao-mateus',
    nome: 'São Mateus',
    bairro: 'São Mateus',
    endereco: 'Rua Antonio Previato, 566',
    referencia: 'Ao lado do Hospital Geral de São Mateus',
    cidade: 'São Paulo · SP',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+Antonio+Previato+566+S%C3%A3o+Mateus+S%C3%A3o+Paulo+SP',
    telefones: [
      { display: '(11) 96262-5396', numero: '5511962625396' },
      { display: '(11) 96335-0950', numero: '5511963350950' },
    ],
    whatsapp: wa('5511962625396', 'Olá! Vim pelo site e gostaria de agendar na unidade São Mateus.'),
    horarios: [
      { dias: 'Segunda a sexta', faixa: '08h — 17h' },
      { dias: 'Sábado', faixa: '08h — 13h' },
      { dias: 'Domingo', faixa: 'Fechado' },
    ],
    agenda: [null, [h(8), h(17)], [h(8), h(17)], [h(8), h(17)], [h(8), h(17)], [h(8), h(17)], [h(8), h(13)]],
  },
  {
    id: 'itaim-paulista',
    nome: 'Itaim Paulista',
    bairro: 'Itaim Paulista',
    endereco: 'Rua Severino Batista de Menezes, 25',
    referencia: 'Travessa da Avenida Marechal Tito',
    cidade: 'São Paulo · SP',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+Severino+Batista+de+Menezes+25+Itaim+Paulista+S%C3%A3o+Paulo+SP',
    telefones: [{ display: '(11) 94930-4663', numero: '5511949304663' }],
    whatsapp: wa('5511949304663', 'Olá! Vim pelo site e gostaria de agendar na unidade Itaim Paulista.'),
    horarios: [
      { dias: 'Segunda a sexta', faixa: '08h — 17h' },
      { dias: 'Sábado', faixa: '08h — 12h30' },
      { dias: 'Domingo', faixa: 'Fechado' },
    ],
    agenda: [null, [h(8), h(17)], [h(8), h(17)], [h(8), h(17)], [h(8), h(17)], [h(8), h(17)], [h(8), h(12, 30)]],
  },
]

/** Link de WhatsApp com o nome do exame já escrito na mensagem. */
export function whatsappExame(u: Unidade, exame: string) {
  return wa(
    u.telefones[0].numero,
    `Olá! Vim pelo site e gostaria de agendar ${exame} na unidade ${u.nome}.`,
  )
}

/* ==========================================================================
   NAVEGAÇÃO E SEÇÕES
   ========================================================================== */

export const nav = [
  { href: '#a-clinica', label: 'A clínica' },
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#exames', label: 'Exames' },
  { href: '#unidades', label: 'Unidades' },
  { href: '#duvidas', label: 'Dúvidas' },
]

export const hero = {
  h1: ['Consulta e exame ', 'sem plano de saúde.', ''],
  lead: 'Duas unidades na Zona Leste de São Paulo, com médicos especialistas e equipamentos modernos. Escolha a mais perto de você e agende pelo WhatsApp.',
  rotulo: 'Escolha sua unidade',
  selos: ['Resultado rápido', 'De segunda a sábado', 'Equipamentos modernos'],
}

export const sobre = {
  eyebrow: 'A clínica',
  h2: 'Saúde de qualidade ao alcance de todos.',
  lead: 'A Saúde para Todos existe para que não ter plano de saúde deixe de ser motivo para adiar uma consulta. Estrutura moderna, equipe qualificada e preço popular, nas duas unidades.',
  principios: [
    {
      titulo: 'Particular a preço popular',
      texto:
        'Atendimento particular pensado para quem não tem plano de saúde e precisa resolver. O valor de cada consulta e exame é informado no WhatsApp, antes de você agendar.',
    },
    {
      titulo: 'Atendimento com respeito',
      texto:
        'Do agendamento à entrega do resultado, cada paciente é atendido com atenção e sem pressa. Sala de espera confortável e equipe que explica o que vai acontecer.',
    },
    {
      titulo: 'Equipe e equipamento',
      texto:
        'Médicos especialistas com experiência em hospitais de referência de São Paulo e aparelhos modernos, para um diagnóstico em que dá para confiar.',
    },
  ],
}

export const especialidades = {
  eyebrow: 'Especialidades',
  h2: 'Sete especialidades, nas duas unidades.',
  lead: 'Se você não sabe por onde começar, marque com a clínica geral: é a consulta que organiza o resto.',
  itens: [
    { nome: 'Clínica Geral', quando: 'Primeira consulta, sintomas gerais e encaminhamento', icone: 'estetoscopio' },
    { nome: 'Cardiologia', quando: 'Coração, pressão alta e circulação', icone: 'coracao' },
    { nome: 'Ginecologia', quando: 'Saúde da mulher, pré-natal e exames de rotina', icone: 'ginecologia' },
    { nome: 'Geriatria', quando: 'Cuidado continuado da pessoa idosa', icone: 'geriatria' },
    { nome: 'Psiquiatria', quando: 'Ansiedade, sono, humor e acompanhamento', icone: 'mente' },
    { nome: 'Nutrição', quando: 'Alimentação, peso e apoio em doenças crônicas', icone: 'nutricao' },
    { nome: 'Fisioterapia', quando: 'Recuperação de dor, lesão e mobilidade', icone: 'fisioterapia' },
  ],
}

export type Exame = { nome: string; desc: string; termos: string }

export const exames = {
  eyebrow: 'Exames',
  h2: 'Procure pelo nome que está no seu pedido médico.',
  lead: 'Digite o exame e veja se a clínica realiza. O botão já abre o WhatsApp com o nome do exame escrito.',
  busca: {
    label: 'Buscar exame',
    placeholder: 'ex.: ultrassom, holter, doppler…',
    limpar: 'Limpar busca',
  },
  grupos: [
    {
      nome: 'Cardiologia',
      itens: [
        { nome: 'Ecocardiograma com Doppler', desc: 'Avalia o funcionamento do coração em tempo real', termos: 'eco ecocardiograma coracao doppler' },
        { nome: 'Holter 24 horas', desc: 'Monitoramento contínuo do ritmo cardíaco', termos: 'holter ritmo arritmia 24 horas' },
        { nome: 'M.A.P.A. 24 horas', desc: 'Registro automático da pressão arterial ao longo do dia', termos: 'mapa pressao arterial hipertensao 24 horas' },
        { nome: 'Doppler de carótidas e vertebrais', desc: 'Avalia o fluxo de sangue nas artérias do pescoço', termos: 'doppler carotida carotidas vertebrais arterias pescoco' },
      ] as Exame[],
    },
    {
      nome: 'Ultrassonografia',
      itens: [
        { nome: 'Ultrassom geral', desc: 'Abdômen, rins e vias urinárias', termos: 'ultrassom ultrassonografia usg abdome abdomen rins vias urinarias barriga' },
        { nome: 'Ultrassom obstétrico', desc: 'Acompanhamento da gestação', termos: 'ultrassom obstetrico gravidez gestacao bebe pre-natal' },
        { nome: 'Ultrassom morfológico', desc: 'Avaliação fetal completa', termos: 'ultrassom morfologico feto gestacao bebe' },
        { nome: 'Ultrassom transvaginal', desc: 'Exame ginecológico detalhado', termos: 'ultrassom transvaginal ginecologico utero ovario' },
        { nome: 'Ultrassom de mamas', desc: 'Detecção de alterações mamárias', termos: 'ultrassom mama mamas seio nodulo' },
        { nome: 'Ultrassom com Doppler', desc: 'Avaliação do fluxo sanguíneo', termos: 'ultrassom doppler fluxo sanguineo circulacao' },
      ] as Exame[],
    },
  ],
  vazio: {
    titulo: 'Esse exame não está na lista.',
    texto:
      'A lista traz os mais procurados, mas a clínica realiza outros exames sob consulta. Mande uma foto do seu pedido médico no WhatsApp e a equipe confirma.',
  },
  nota: 'Realiza outros exames além dos listados. Consulte a disponibilidade pelo WhatsApp.',
  cta: 'Agendar',
}

export const secaoUnidades = {
  eyebrow: 'Unidades',
  h2: 'Duas unidades na Zona Leste.',
  lead: 'Mesmo atendimento nas duas. Escolha pela distância.',
  verMapa: 'Ver no mapa',
  agendar: 'Agendar pelo WhatsApp',
}

export const faq = {
  eyebrow: 'Dúvidas',
  h2: 'O que as pessoas perguntam antes de agendar.',
  items: [
    {
      q: 'Preciso ter plano de saúde?',
      answer: [
        'Não. O atendimento é **particular, a preço popular**, e você agenda direto pelo WhatsApp da unidade — sem carteirinha, sem autorização, sem carência.',
      ],
      schemaAnswer:
        'Não. O atendimento da Clínica Popular Saúde para Todos é particular, a preço popular, e o agendamento é feito pelo WhatsApp da unidade.',
    },
    {
      q: 'Quanto custa a consulta ou o exame?',
      answer: [
        'A clínica não publica tabela de preços no site. O valor de cada consulta e de cada exame é **informado no atendimento pelo WhatsApp**, antes de você agendar.',
      ],
      schemaAnswer:
        'A clínica não publica tabela de preços. O valor de cada consulta e exame é informado no atendimento pelo WhatsApp, antes do agendamento.',
    },
    {
      q: 'Preciso de pedido médico para fazer um exame?',
      answer: [
        'Depende do exame. Se você **já tem o pedido em mãos**, mande a foto no WhatsApp: a equipe confere e agenda.',
        'Se ainda não tem, dá para passar antes por uma consulta na própria clínica e sair de lá com o pedido.',
      ],
      schemaAnswer:
        'Depende do exame. Quem já tem o pedido médico pode enviar a foto pelo WhatsApp para agendar. Quem não tem pode passar antes por uma consulta na clínica.',
    },
    {
      q: 'Vocês fazem um exame que não está na lista?',
      answer: [
        'A lista do site traz os mais procurados. A clínica realiza **outros exames sob consulta** — pergunte pelo WhatsApp antes de se deslocar.',
      ],
      schemaAnswer:
        'A lista do site traz os exames mais procurados. A clínica realiza outros exames sob consulta, confirmados pelo WhatsApp.',
    },
    {
      q: 'Atendem no sábado?',
      answer: [
        'Sim. **São Mateus** atende sábado das 08h às 13h e **Itaim Paulista** das 08h às 12h30. De segunda a sexta, as duas unidades funcionam das 08h às 17h. Domingo não há atendimento.',
      ],
      schemaAnswer:
        'Sim. A unidade São Mateus atende aos sábados das 08h às 13h e a unidade Itaim Paulista das 08h às 12h30. De segunda a sexta, ambas funcionam das 08h às 17h.',
    },
    {
      q: 'Como faço para agendar?',
      answer: [
        'Pelo WhatsApp da unidade mais perto de você: **São Mateus (11) 96262-5396** ou **Itaim Paulista (11) 94930-4663**. Diga a especialidade ou o exame e a equipe retorna com os horários.',
      ],
      schemaAnswer:
        'O agendamento é feito pelo WhatsApp: São Mateus (11) 96262-5396 ou Itaim Paulista (11) 94930-4663.',
    },
    {
      q: 'Quem é o médico responsável pela clínica?',
      answer: [
        'O responsável técnico é o **Dr. Carlos Ricardo Bartra San Martin, CRM 121896**.',
      ],
      schemaAnswer:
        'O responsável técnico é o Dr. Carlos Ricardo Bartra San Martin, CRM 121896.',
    },
  ],
}

export const ctaFinal = {
  eyebrow: 'Agendamento',
  h2: 'Escolha a unidade e mande uma mensagem.',
  lead: 'A equipe responde no horário de funcionamento com os horários disponíveis e o valor.',
  botao: 'Agendar pelo WhatsApp',
  ou: 'Prefere e-mail?',
}

export const rodape = {
  tagline: 'Saúde de qualidade e acessível para toda a população.',
  redes: 'Redes sociais',
  direitos: 'Todos os direitos reservados.',
}

/** Marca da proposta. Aparece uma única vez, discreta, no rodapé. */
export const proposta = {
  aviso: 'Página de demonstração. Não é o site oficial da clínica.',
  autoria: 'Proposta · Conexxio',
}
