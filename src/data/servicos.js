/**
 * Os três serviços confirmados pela operação.
 * Não acrescentar regras (horários, limites, tipos de pacote) sem confirmação.
 * `icone` é o desenho (atributo `d`) de um SVG 24x24.
 */
export const servicos = [
  {
    id: 'retirada',
    ancora: '#retirada',
    titulo: 'Retirada de compras',
    resumo:
      'Quando o aplicativo avisar que o pacote está disponível, é só apresentar o QR Code da compra.',
    destaque: 'Não precisa de documento.',
    icone: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
  },
  {
    id: 'despacho',
    ancora: '#vendedores',
    titulo: 'Despacho de vendas',
    resumo:
      'Vendedores da cidade trazem os pacotes preparados, e a coleta logística os recolhe aqui.',
    destaque: 'Traga o pacote já preparado.',
    icone: 'M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z',
  },
  {
    id: 'devolucao',
    ancora: '#devolucoes',
    titulo: 'Devolução de compras',
    resumo:
      'Solicite a devolução no aplicativo e siga as orientações. Ele gera o QR Code e informa onde entregar.',
    destaque: 'Só quando o app indicar este endereço, com o pacote lacrado.',
    icone: 'M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3',
  },
]
