# Brief — Clínica Popular Saúde para Todos

Levantamento feito em 19/08/2026 a partir do site atual do negócio.
Fontes: https://popularsaudeparatodos.com.br/ (WebFetch + captura Playwright
full-page em 1440 e 390, DOM lido via getComputedStyle).

## Identificação

- **Nome:** Clínica Popular Saúde para Todos
- **Tagline atual:** "Saúde de qualidade e acessível para toda a população"
- **H1 atual:** "Você não precisa de plano de saúde para ter o melhor atendimento."
- **Responsável técnico:** Dr. Carlos Ricardo Bartra San Martin — CRM 121896
- **E-mail:** saude_paratodos@outlook.com
- **CNPJ:** não publicado no site
- **Site atual:** feito na Lovable (favicon servido de `gpt-engineer-file-uploads`),
  crédito de rodapé "Agência Deblian"

## Unidades

### São Mateus
- Rua Antonio Previato, 566 — ao lado do Hospital Geral de São Mateus
- São Mateus — São Paulo — SP
- WhatsApp/telefone: (11) 96262-5396 e (11) 96335-0950
- Seg a Sex 08h–17h · Sáb 08h–13h
- wa.me/5511962625396

### Itaim Paulista
- Rua Severino Batista de Menezes, 25 — travessa da Av. Marechal Tito
- Itaim Paulista — São Paulo — SP
- WhatsApp/telefone: (11) 94930-4663
- Seg a Sex 08h–17h · Sáb 08h–12h30
- wa.me/5511949304663

## O que vende

Consultas particulares a preço popular e exames de imagem/cardiologia.
**Nenhum preço é publicado no site.** O valor é informado no atendimento.

**Especialidades (7):** Cardiologia, Fisioterapia, Geriatria, Clínica Geral,
Nutrição, Ginecologia, Psiquiatria.

**Exames — Cardiologia (4):**
- Doppler de Carótidas e Vertebrais — avalia o fluxo sanguíneo nas artérias
- Ecocardiograma com Doppler — avalia o funcionamento do coração em tempo real
- Holter 24 Horas — monitoramento contínuo do ritmo cardíaco
- M.A.P.A. 24 Horas — registro automático da pressão arterial

**Exames — Ultrassonografia (6):**
- Ultrassom Geral — abdômen, rins e vias urinárias
- Ultrassom Obstétrico — acompanhamento da gestação
- Ultrassom de Mamas — detecção de alterações mamárias
- Ultrassom Transvaginal — exame ginecológico detalhado
- Ultrassom Morfológico — avaliação fetal completa
- Ultrassom com Doppler — avaliação de fluxo sanguíneo

O site declara que realiza outros exames além dos listados, sob consulta
pelo WhatsApp.

## Diferenciais declarados

- Resultados rápidos
- Atendimento de segunda a sábado
- Equipamentos modernos
- Médicos especialistas com experiência em hospitais de referência de São Paulo
- Estrutura moderna, sala de espera confortável
- Missão: atendimento respeitoso, saúde de alta qualidade a baixo custo
- Visão: ser a melhor clínica popular, independente de recursos financeiros
- Valores: foco no paciente, tratamento afetuoso, responsabilidade, ética, respeito

## Redes

- Instagram: https://www.instagram.com/popularsaudeparatodos/
- Facebook: https://www.facebook.com/popularsaudeparatodos

## Estrutura do site atual (referência)

1. Header com logo + menu (Início, Sobre, Especialidades, Exames, Unidades)
2. Hero azul com foto de médica ao fundo + escolha de unidade (2 botões WhatsApp)
3. Sobre a clínica + 3 cards (Missão, Visão, Valores)
4. Especialidades — grade de 7 cards com ícone
5. Exames — duas colunas (Cardiologia, Ultrassonografia)
6. Unidades — dois cards espelhados com endereço, telefone, horário e WhatsApp
7. Rodapé azul com contatos e redes

## Tokens de marca extraídos do DOM ao vivo

| Token | Valor | Uso no site atual |
|---|---|---|
| Azul da marca | `rgb(30,53,143)` = `#1E358F` | fundo do hero, títulos de card, rodapé |
| Verde de ação | `rgb(0,204,99)` = `#00CC63` | todos os botões de WhatsApp |
| Texto | `rgb(23,29,54)` = `#171D36` | corpo |
| Texto secundário | `rgb(98,104,132)` = `#626884` | apoio |
| Superfície | `rgb(246,246,249)` = `#F6F6F9` | faixas alternadas |
| Tipografia | Inter (única família, 400/500/600/700) | tudo |
| Raio | 8px predominante, 9999px nos botões/pílulas | |

**Logo:** `https://popularsaudeparatodos.com.br/assets/logo-BJF4eKPK.png`
(1335×299, PNG com alpha) — cruz azul + crescente verde + grupo de pessoas,
wordmark em serifa itálica pesada. É o único asset do prospect reaproveitado.

## Problemas do site atual que a proposta resolve

1. **Escolher a unidade é a primeira pergunta da página**, feita antes de a
   pessoa saber o que a clínica faz — e a escolha não persiste: o resto da
   página continua mostrando as duas unidades em paralelo, duplicando endereço,
   telefone e horário.
2. **Não dá para saber se está aberto agora.** O horário existe, mas em texto
   estático; quem abre o site às 19h de sábado não tem como saber que ninguém
   vai responder.
3. **A lista de exames não é pesquisável.** A pessoa chega com um pedido médico
   na mão procurando um nome específico e precisa varrer duas colunas.
4. **Contraste do botão principal reprova em acessibilidade**: texto branco
   sobre `#00CC63` dá ~2,1:1, abaixo do mínimo 4,5:1 da WCAG AA. Parte do
   público é idosa (a clínica atende geriatria).
5. **Sem FAQ e sem prova.** Nenhuma resposta às objeções óbvias — precisa de
   pedido médico? precisa de plano? quanto custa? quem é o médico responsável?
   O CRM do responsável técnico está no rodapé, em letra miúda.
6. **Nenhum dado estruturado.** Sem JSON-LD de `MedicalClinic`, as duas
   unidades não aparecem para o Google como estabelecimentos com endereço,
   horário e telefone.

## O que NÃO foi apurado (não inventar)

- Preços de consultas e exames
- Formas de pagamento (cartão, parcelamento, PIX)
- Se é necessário pedido médico para cada exame
- Prazo real de entrega de resultado ("resultados rápidos" é o que o site diz,
  sem número)
- Convênios ou parcerias
- Nomes dos demais médicos além do responsável técnico
- Data de fundação, número de pacientes atendidos
