# Dany Beer Conveniência — Contexto do projeto

> **Use este arquivo como fonte de contexto ao retomar o projeto.** Se o contexto da conversa se perder, envie/anexe este arquivo e diga para continuar a partir dele. Atualize o arquivo quando decisões importantes forem tomadas.

## Objetivo

Criar uma landing page profissional para **Dany Beer Conveniência**, um estabelecimento/ponto parceiro de logística do Mercado Livre. O site deve explicar os serviços aos clientes, reduzir dúvidas recorrentes e facilitar localização e contato. O projeto também será usado pelo Gabriel como aprendizado prático de **React** e como peça de portfólio.

**Não é** uma agência de marketing, gestão de anúncios ou consultoria para vendedores. Não apresentar o site como oficial do Mercado Livre.

## Operação e serviços confirmados

### 1. Retirada de compras
- Compradores podem selecionar a agência como endereço/ponto de entrega/retirada quando a opção estiver disponível no app.
- A pessoa deve aguardar o aplicativo indicar que o pacote chegou/está disponível para retirada.
- Para retirar, **basta o QR Code da compra**. Não é necessário documento.
- **Qualquer pessoa que tenha o QR Code pode retirar** o pacote.

### 2. Despacho de vendas de vendedores locais
- Vendedores que residem na cidade levam suas vendas/pacotes preparados à agência.
- A coleta logística passa no estabelecimento e recolhe os pacotes, levando-os ao centro de distribuição ou à próxima etapa do fluxo.
- Não inventar regras de horário, limites, tipos de pacote ou procedimentos que ainda não foram informados.

### 3. Devoluções de compras
- A devolução só pode ser feita na Dany Beer Conveniência **quando o aplicativo do Mercado Livre direcionar especificamente o cliente para esse local**. Às vezes o app pode direcionar a outro local, como Correios; o cliente deve obedecer ao destino informado pelo aplicativo.
- O cliente primeiro solicita a devolução no app e realiza os procedimentos necessários.
- O app gera um QR Code de devolução e informa o local onde a devolução deve ser feita.
- O cliente deve seguir as orientações do aplicativo.
- **A embalagem é o ponto crítico e precisa ser destacado com muita clareza na página:**
  - Embalar o produto, preferencialmente na embalagem original.
  - Se não tiver a embalagem original, usar plástico ou caixa apropriada, que **não seja a embalagem própria do produto**.
  - A embalagem deve estar completamente fechada e lacrada.
  - Não pode ter buracos, aberturas ou formas de abrir facilmente.
  - O pacote precisa chegar pronto e adequadamente embalado antes de ser entregue na agência.
- Devoluções recebidas são encaminhadas pela coleta junto com os pacotes dos vendedores.

## Conteúdo/arquitetura sugerida para a landing page

1. Header: identidade/logo, navegação para serviços, localização e contato.
2. Hero: apresentação clara do estabelecimento e proposta; CTA para localização/serviços.
3. Visão geral dos três serviços: retirada, despacho e devolução.
4. Seção detalhada de retirada, explicando QR Code e que não exige documento (qualquer pessoa com QR pode retirar).
5. Seção para vendedores: como levar pedidos preparados para despacho.
6. Seção de devoluções: seguir app, QR Code e destino indicado; aviso destacado de embalagem obrigatória e adequada.
7. Localização: endereço, mapa e instruções de como chegar.
8. Horário de funcionamento.
9. FAQ com dúvidas frequentes.
10. Contato (WhatsApp/telefone se forem fornecidos) e footer.

A estrutura é uma sugestão inicial, pode ser ajustada conforme conteúdo e UX.

## Direção visual inicial

- Visual moderno, profissional e acolhedor, adequado a um negócio local.
- Sugestão inicial de paleta: amarelo como destaque, grafite/preto para contraste e fundo claro.
- Identidade própria, sem imitar o site oficial do Mercado Livre nem sugerir que a agência é o marketplace.
- Usar fotografia real da agência/fachada/balcão quando for disponibilizada; não inventar fotos ou detalhes do estabelecimento.
- Design responsivo, mobile-first, com CTA claro e boa legibilidade.
- Dar especial destaque visual à instrução de embalagem nas devoluções.

**05/12/2026:** Gabriel pediu a paleta do Mercado Livre (amarelo e azul), com visual comercial e elegante; isso substitui a paleta âmbar + grafite sugerida antes. Continua valendo: não usar logo do Mercado Livre nem sugerir que o site é oficial. Falta aprovação final.

## Stack e objetivo de aprendizado

- React
- Vite
- JavaScript (sem TypeScript no início)
- CSS
- Git/GitHub
- Hospedagem gratuita (possivelmente Vercel; ainda não definido)

O site deve ser desenvolvido como projeto de portfólio e também para uso real.

## Como ensinar / trabalhar com Gabriel

- Gabriel já tem conhecimentos de HTML, CSS e JavaScript.
- Ensinar React construindo o site, em passos pequenos, explicando os conceitos que aparecerem.
- Não despejar blocos enormes de código sem contexto nem fazer todo o projeto de uma vez sem explicar.
- Incentivar que ele implemente e compreenda, e depois revisar/ajudar a depurar.
- Manter padrão profissional: acessibilidade, responsividade, semântica, SEO, desempenho, componentes reutilizáveis, validação, legibilidade, manutenção e testes quando fizer sentido.
- Evitar soluções improvisadas, código genérico de tutorial e “AI slop”.
- Manter o escopo prático, sem documentação formal desnecessária para o site (a documentação de contexto deste arquivo é para manter continuidade entre conversas).

## Dados confirmados (13/02/2026)

- **Endereço:** Rua Dinamarca, 186 — Bairro Paraíso, Divinópolis/MG. (CEP e ponto de referência ainda não informados.)
- **Horário:** segunda a sexta, 10h às 18h; sábado, 10h às 14h. (Domingo não informado — não assumir.)
- **Contato público:** WhatsApp **37 9 2000-6788** (`5537920006788`).
- Estrutura: o horário ficou como lista (`[{dias, horarios}]`) porque há mais de um período; o WhatsApp guarda só dígitos com DDI e o formato exibido é montado na tela.

## Dados ainda pendentes (não inventar)

- CEP e ponto de referência ("ao lado do…") do endereço.
- Logo/identidade visual existente (se houver) e cores preferidas.
- Fotos reais da agência, fachada, espaço e balcão (Gabriel vai enviar depois).
- Instagram/redes sociais, se houver.
- Outros detalhes operacionais que a mãe do Gabriel confirmar (ex.: limites ou horário de coleta para vendedores).

## Decisões / estado atual

- Nome do estabelecimento confirmado: **Dany Beer Conveniência**.
- Descrição correta: ponto/agência parceiro de logística do Mercado Livre com retirada de compras, despacho de vendas e devoluções encaminhadas pelo app.
- O QR Code é suficiente para retirada; não exigir documento. Quem tem o QR pode retirar.
- Devolução: somente no endereço que o aplicativo indicar; seguir as instruções do app.
- Embalagem segura e lacrada para devolução é requisito importante a ser comunicado com destaque.
- Endereço, horário e WhatsApp confirmados (ver "Dados confirmados").

### Decisões tomadas em 13/02/2026

- **Escopo de conteúdo**: o site apresenta apenas os 3 serviços de logística (retirada, despacho, devolução). Não haverá seção sobre produtos da loja de conveniência (a menos que a operação confirme e queira).
- **Dados pendentes**: todas as seções serão construídas já, com os dados centralizados em `src/data/loja.js`. Campos `null` = pendente → a interface mostra um estado provisório claramente marcado; o dado real entra em um só arquivo.
- **CSS**: CSS Modules por componente (recurso nativo do Vite, zero dependências) + globais `src/styles/tokens.css` (variáveis de design) e `src/styles/base.css` (reset/estilos globais).
- **Decisões técnicas propostas e aceitas**: página única com navegação por âncoras (sem React Router); FAQ em `<details>/<summary>` nativo; menu mobile com `useState`; sem formulário de contato (link direto para WhatsApp); ícones em SVG inline (sem biblioteca); paleta âmbar `#F5B301` + grafite `#16181D` + off-white `#FAF8F3` + terracota `#C2410C` só para o aviso de embalagem (evita imitar amarelo+azul do Mercado Livre).

### Estado do projeto (Etapa 1 concluída — 13/02/2026)

- Scaffold criado com create-vite v9.3.4 (template React): **React 19.3, Vite 8.3, oxlint** (substitui ESLint no template oficial).
- Boilerplate de demonstração removido; estrutura `src/components/`, `src/data/`, `src/styles/` criada.
- `src/data/loja.js` com dados confirmados e pendências como `null`.
- `index.html` com `lang="pt-BR"`, título e meta description.
- Verificação: `npm run lint` limpo, `npm run build` OK, build servido com HTTP 200 e dados presentes no bundle.
- **Pendente de verificação visual**: abrir `npm run dev` no navegador (etapa do Gabriel).
- Próxima: **Etapa 2** — `tokens.css` + `base.css` + componente `Header`.

### Estado do projeto (Etapa 2 concluída — 13/02/2026)

- `src/styles/tokens.css` — design tokens: paleta (amarelo/grafite/off-white/terracota), tipografia do sistema, escala de espaçamento 4px, raios, `--largura-conteudo`, `--altura-cabecalho` e `--cor-foco` (sobrescrito para amarelo dentro do cabeçalho escuro).
- `src/styles/base.css` — reset mínimo próprio (sem biblioteca), `scroll-padding-top` para o cabeçalho fixo, `prefers-reduced-motion`, `:focus-visible`, utilitário `.container` e `.skip-link`.
- `src/components/Header.jsx` + `Header.module.css` — cabeçalho sticky escuro: wordmark provisório, navegação por âncoras (escondida no mobile por enquanto) e CTA de WhatsApp funcionando desde já. Itens em array + `key`.
- `App.jsx` — skip-link, `<main id="conteudo" tabIndex={-1}>` e `loja.endereco.cidade` agora real (Divinópolis).
- Verificação: lint limpo; build OK (20 módulos, CSS 3,16 kB / 1,23 kB gzip); classes do CSS Modules confirmadas hasheadas no bundle.
- **Pendente de verificação visual**: Gabriel abre `npm run dev`.
- Próxima: **Etapa 3** — menu mobile com `useState` (abrir/fechar, `Esc`, `aria-expanded`), completando o Header.

### Estado do projeto (Etapa 3 concluída — 04/12/2026)

- `Header.jsx`: menu mobile com `useState`, botão com `aria-expanded`/`aria-controls`, `useEffect` para fechar com `Esc` (devolvendo o foco ao botão via `useRef`) e fechamento ao clicar em um link. O link do WhatsApp agora vem de `src/data/loja.js`.
- `Header.module.css`: painel abaixo do cabeçalho no mobile; navegação em linha a partir de 48em.
- Verificação: lint limpo, build OK; testado no navegador em 320px (abrir, `Esc`, clique em link, sem rolagem horizontal) e em 768px (navegação em linha).
- As âncoras do menu ainda não têm seções de destino.

### Estado do projeto (Etapa 4 concluída — 04/12/2026)

- `Hero.jsx` + `Hero.module.css`: título, texto de apresentação, CTAs ("Ver serviços" → `#servicos`; "Como chegar" → Google Maps, usando `mapaUrl` ou busca pelo endereço) e cartão com endereço e horário vindos de `loja.js`.
- `base.css`: utilitário `.somente-leitor`. `App.jsx`: conteúdo provisório substituído pelo `Hero`.
- Verificação: lint limpo, build OK; conferido no navegador em 320px e 1280px.

### Estado do projeto (Etapa 5 concluída — 05/12/2026)

- Seção `#servicos`: `Servicos.jsx` renderiza `src/data/servicos.js` com o componente reutilizável `CartaoServico.jsx` (props), cada um com seu CSS Module.
- Verificação: lint limpo, build OK; conferido no navegador em 320px e 1280px.
- Etapas 3 e 4 commitadas no branch `etapa-3-4-menu-hero`; Gabriel preferiu não juntar na `main` por enquanto.

### Estado do projeto (Etapa 6 concluída — 05/12/2026)

- Seção `#retirada`: `Retirada.jsx` + CSS Module, com passo a passo em `<ol>` e aviso de que basta o QR Code (sem documento; quem tiver o QR pode retirar).
- Verificação: lint limpo, build OK; conferido no navegador em 320px e 1280px.

### Estado do projeto (Etapa 7 concluída — 05/12/2026)

- Seção `#vendedores`: `Vendedores.jsx` + CSS Module (faixa escura), só com fatos confirmados e link de WhatsApp com mensagem pronta.
- Verificação: lint limpo, build OK; conferido no navegador em 320px e 1280px.

### Estado do projeto (Etapa 8 concluída — 05/12/2026)

- Seção `#devolucoes`: `Devolucoes.jsx` + CSS Module, passos em `<ol>` e aviso de embalagem em destaque (terracota).
- Verificação: lint limpo, build OK; conferido no navegador em 320px e 1280px.

### Estado do projeto (Etapa 9 concluída — 05/12/2026)

- Seção `#visitenos`: `Localizacao.jsx` + CSS Module, com endereço, CEP e referência marcados "A confirmar", horário e link do Google Maps (sem mapa incorporado).
- `src/data/endereco.js`: `enderecoCompleto` e `linkMapa`, usados por `Hero` e `Localizacao`.
- Verificação: lint limpo, build OK; conferido no navegador em 320px e 1280px.

### Estado do projeto (Etapa 10 concluída — 05/12/2026)

- Seção `#faq`: `Faq.jsx` + CSS Module com `<details>/<summary>`; perguntas em `src/data/perguntas.js`, só com fatos confirmados. Todas as âncoras do menu têm destino.
- Verificação: lint limpo, build OK; conferido no navegador em 320px e 1280px.

### Estado do projeto (Etapa 11 concluída — 05/12/2026)

- `Footer.jsx` + CSS Module: descrição, WhatsApp formatado na tela, endereço com link do mapa, horário, aviso de que não é site oficial do Mercado Livre e "Voltar ao topo". Todas as seções planejadas existem.
- Verificação: lint limpo, build OK; conferido no navegador em 320px e 1280px; nenhuma âncora sem destino.

### Estado do projeto (Etapa 12 — revisão — 05/12/2026)

- SEO em `index.html`: `theme-color`, Open Graph e JSON-LD `LocalBusiness` (**repete dados de `loja.js`; atualizar os dois**).
- `Header.jsx`: menu mobile fecha quando o foco do teclado sai do cabeçalho.
- README atualizado.
- Verificação: lint limpo, build OK; no navegador, sem ids repetidos, sem textos abaixo de contraste 4,5:1 e sem erros no console. Não foi rodado Lighthouse nem teste com leitor de tela ou celular real.

### Estado do projeto (redesign visual — 05/12/2026)

- Paleta em `tokens.css`: amarelo `#FFE600`, azul `#1F5FD0`/`#3483FA`, marinho `#1D2260`/`#12153F`; terracota só no aviso de embalagem (`--cor-alerta`).
- Novo componente `TituloSecao`; botões compartilhados (`.botao`) e `.secao` em `base.css`; cartões de serviço com "Saiba mais"; Hero escuro com cartão de endereço, horário e WhatsApp.
- Verificação: lint limpo, build OK; navegador em 320, 375, 840 e 1280px.

### Ajustes de 05/12/2026

- CEP **35500-512** e ponto de referência **"Na rua da escola"** confirmados (em `loja.js` e no JSON-LD).
- Título do Hero: "Retirada, despacho e devolução."
- Gabriel pediu a logo do Mercado Livre no lugar do "D". Arquivo em `src/assets/logo.png`, exibido pelo `Header` (testado em 375 e 1280px). **Antes de publicar:** conferir se as regras de marca para parceiros permitem esse uso.

### Publicação no GitHub Pages (05/12/2026)

- Tela branca: o Pages servia o código-fonte da `main`. Correção: `base: '/Agencia-Dany-Beer/'` no `vite.config.js` e workflow `.github/workflows/deploy.yml` (build e publicação).
- Requer em Settings → Pages → Source: **GitHub Actions**, além de commit e push.
- Endereço: https://gabrielkrull.github.io/Agencia-Dany-Beer/ (em desenvolvimento local, o site também abre em `/Agencia-Dany-Beer/`).

### Animações (05/12/2026)

- Site publicado e funcionando no GitHub Pages.
- `hooks/useRevelar.js` + `styles/animacoes.css`: elementos com `data-revelar` surgem ao rolar. Animações de entrada no Hero, efeitos de hover, alerta pulsando e abertura do FAQ.
- Respeitam "reduzir movimento". Verificação: lint, build e navegador (todos os elementos revelados, sem rolagem horizontal).

## Próximo passo ao retomar

**Publicação** (hospedagem ainda não definida; possivelmente Vercel). Antes: Gabriel e a mãe conferem os textos e o número de WhatsApp. Depois de publicar: `og:url` e `og:image`. Pendências: logo/fotos reais, redes sociais, aprovação da identidade visual e regras operacionais (limites/horário de coleta para vendedores). Nada disso pode ser inventado.

## Como retomar com este arquivo

Ao anexar/mandar este arquivo em uma nova conversa, usar uma instrução como:

> “Este é o contexto do projeto Dany Beer Conveniência. Leia e continue de onde paramos. Respeite os fatos confirmados e pendências, não invente informações e me ensine React enquanto construímos o site.”
