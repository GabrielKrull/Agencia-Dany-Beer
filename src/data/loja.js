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

  // Pendente: rua, número, bairro, cidade, UF, CEP e ponto de referência.
  endereco: {
    logradouro: null,
    numero: null,
    bairro: null,
    cidade: null,
    uf: null,
    cep: null,
    referencia: null,
  },

  // Pendente: dias e horários de funcionamento.
  horario: {
    dias: null,
    horarios: null,
    observacao: null,
  },

  // Pendente: contato público que aparecerá no site.
  contato: {
    whatsapp: null, // formato: só dígitos com DDI, ex.: '5511999999999'
    telefone: null,
  },

  // Pendente: redes sociais que o estabelecimento queira divulgar.
  instagram: null,

  // Pendente: URL do mapa/embed assim que o endereço for confirmado.
  mapaUrl: null,
}
