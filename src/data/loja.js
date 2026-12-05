/**
 * Fonte única de dados da Dany Beer Conveniência.
 *
 * REGRA: só entram aqui informações confirmadas pela operação.
 * `null` significa "pendente" — a interface deve exibir um estado
 * provisório em vez de texto inventado.
 */

export const loja = {
  nome: 'Dany Beer Conveniência',
  descricao:
    'Ponto parceiro de logística do Mercado Livre: retirada de compras, despacho de vendas e devoluções.',

  // Confirmado em 13/02/2026; CEP e ponto de referência em 05/12/2026.
  endereco: {
    logradouro: 'Rua Dinamarca',
    numero: '186',
    bairro: 'Paraíso',
    cidade: 'Divinópolis',
    uf: 'MG',
    cep: '35500-512',
    referencia: 'Na rua da escola',
  },

  // Confirmado em 13/02/2026. Domingo não informado — não assumir.
  horario: [
    { dias: 'Segunda a sexta', horarios: '10h às 18h' },
    { dias: 'Sábado', horarios: '10h às 14h' },
  ],

  // Confirmado em 13/02/2026. WhatsApp é o contato público.
  contato: {
    whatsapp: '5537920006788', // só dígitos, com DDI 55
    telefone: null,
  },

  // Pendente: redes sociais que o estabelecimento queira divulgar.
  instagram: null,

  // Opcional: link oficial da agência no Google Maps.
  // Se null, a seção de localização monta a busca a partir do endereço.
  mapaUrl: null,
}
