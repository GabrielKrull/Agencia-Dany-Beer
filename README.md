# Dany Beer Conveniência — Landing page

Landing page do ponto parceiro de logística do Mercado Livre **Dany Beer Conveniência**.
Apresenta os três serviços: retirada de compras, despacho de vendas e devoluções.

## Stack

- React 19 + Vite
- JavaScript
- CSS Modules + tokens CSS

## Rodar localmente

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção
npm run preview  # serve o build de produção
npm run lint     # verifica o código com oxlint
```

## Estrutura

- `src/data/loja.js` — fonte única de dados (endereço, horário, contato). Campos `null` = pendente, ainda não informado.
- `src/data/` também guarda serviços, perguntas frequentes e endereço formatado.
- `index.html` — SEO e dados para buscadores (repetem `loja.js`; atualizar os dois).
- `src/components/` — componentes de seção.
- `src/styles/` — tokens de design e estilos globais.
