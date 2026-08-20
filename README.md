# Proposta de site — Clínica Popular Saúde para Todos

Proposta de reformulação do site da Clínica Popular Saúde para Todos
(São Mateus e Itaim Paulista, Zona Leste de São Paulo), feita pela Conexxio.

**Não é o site oficial da clínica.** Toda página vai com
`<meta name="robots" content="noindex, nofollow">` e o `robots.txt` bloqueia
indexação — a proposta não pode disputar busca com o site real nem se passar
por ele.

- Publicado em: https://joao-conexxio.github.io/conexxio-proposta-saude-para-todos/
- Código na `main`, build estático na `gh-pages`.

## O que muda em relação ao site atual

1. **A unidade escolhida vira estado da página.** Endereço, telefone, horário,
   botão do topo, botão de cada exame e barra fixa do celular passam todos a
   falar da unidade que a pessoa escolheu — e a escolha fica salva. Também
   aceita `?unidade=itaim-paulista`, para QR Code na porta ou link de anúncio.
2. **Status "aberto agora", calculado no relógio de São Paulo.** Quem abre o
   site às 19h de sábado vê que a unidade está fechada e quando abre, em vez de
   mandar mensagem no vácuo.
3. **Lista de exames pesquisável**, com sinônimos ("carotida", "usg", "eco"), e
   o botão de cada linha abre o WhatsApp com o nome do exame já escrito.
4. **FAQ**, que o site atual não tem — plano, preço, pedido médico, sábado,
   responsável técnico.
5. **Contraste corrigido.** O verde dos botões atuais rende 2,1:1 com texto
   branco, abaixo do mínimo da WCAG AA; aqui ele escurece para 4,63:1 sobre
   fundo claro e volta ao tom da marca sobre fundo escuro, onde rende 8,4:1.
6. **JSON-LD `MedicalClinic`** para cada unidade, com endereço, horário,
   telefone, especialidades e exames.

O levantamento que originou cada dado, com as fontes, está em
[`content/brief.md`](content/brief.md).

## Rodar

```bash
npm install
npm run dev                                                   # raiz, localhost:3000
NEXT_PUBLIC_BASE_PATH=/conexxio-proposta-saude-para-todos npm run build
touch out/.nojekyll   # sem isto o Jekyll do Pages ignora a pasta _next/
```

Next.js 15 com `output: 'export'`. Todo o conteúdo mora em
[`content/lp.ts`](content/lp.ts).
