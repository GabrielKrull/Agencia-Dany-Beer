import estilos from './Devolucoes.module.css'
import TituloSecao from './TituloSecao.jsx'

const passos = [
  'Solicite a devolução no aplicativo e faça os procedimentos pedidos.',
  'Confira o local indicado. Venha aqui somente se o aplicativo apontar este endereço; ele pode indicar outro, como os Correios.',
  'Embale e lacre o produto antes de sair de casa.',
  'Entregue o pacote pronto e apresente o QR Code de devolução.',
]

// Requisitos de embalagem confirmados pela operação.
const requisitos = [
  'Use, de preferência, a embalagem original.',
  'Sem a original, use um plástico ou uma caixa apropriada, diferente da embalagem própria do produto.',
  'Feche e lacre o pacote completamente.',
  'Não pode haver buracos, aberturas ou formas fáceis de abrir.',
]

function Devolucoes() {
  return (
    <section
      id="devolucoes"
      className="secao"
      aria-labelledby="devolucoes-titulo"
    >
      <div className="container">
        <TituloSecao id="devolucoes-titulo" etiqueta="Devoluções">
          Como devolver uma compra
        </TituloSecao>

        <div className={estilos.conteudo}>
          <ol className={estilos.passos}>
            {passos.map((passo, indice) => (
              <li
                key={passo}
                data-revelar="esquerda"
                style={{ '--atraso': `${indice * 110}ms` }}
              >
                {passo}
              </li>
            ))}
          </ol>

          <div className={estilos.aviso} data-revelar="direita">
            <h3 className={estilos.avisoTitulo}>
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3L2 21h20zM12 10v5M12 18h.01" />
              </svg>
              Atenção à embalagem
            </h3>
            <p className={estilos.avisoTexto}>
              O pacote precisa chegar <strong>pronto e bem embalado</strong>.
            </p>
            <ul className={estilos.requisitos}>
              {requisitos.map((requisito) => (
                <li key={requisito}>{requisito}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Devolucoes
