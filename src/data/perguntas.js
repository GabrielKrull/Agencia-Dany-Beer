import { loja } from './loja.js'

const horario = loja.horario
  .map((periodo) => `${periodo.dias}, das ${periodo.horarios}`)
  .join('; ')

// Respostas baseadas somente em fatos confirmados pela operação.
export const perguntas = [
  {
    pergunta: 'Preciso de documento para retirar minha compra?',
    resposta: 'Não. Basta o QR Code da compra.',
  },
  {
    pergunta: 'Outra pessoa pode retirar o pacote para mim?',
    resposta:
      'Sim. Qualquer pessoa com o QR Code pode retirar, então envie-o apenas para quem você confia.',
  },
  {
    pergunta: 'Quando posso ir buscar meu pacote?',
    resposta:
      'Depois que o aplicativo indicar que o pacote chegou e está disponível, dentro do horário de funcionamento.',
  },
  {
    pergunta: 'Posso fazer qualquer devolução aqui?',
    resposta:
      'Somente quando o aplicativo indicar este endereço. Ele pode direcionar para outro local, como os Correios.',
  },
  {
    pergunta: 'Como devo embalar uma devolução?',
    resposta:
      'De preferência na embalagem original. Sem ela, use um plástico ou uma caixa apropriada, diferente da embalagem própria do produto. O pacote deve chegar fechado, lacrado, sem buracos ou aberturas.',
  },
  {
    pergunta: 'Qual é o horário de funcionamento?',
    resposta: `${horario}.`,
  },
]
