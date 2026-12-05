import estilos from './Retirada.module.css'
import TituloSecao from './TituloSecao.jsx'

// Passo a passo confirmado pela operação. A ordem importa.
const passos = [
  {
    titulo: 'Escolha o ponto no aplicativo',
    texto:
      'Na compra, selecione a agência como local de retirada, quando essa opção estiver disponível.',
  },
  {
    titulo: 'Aguarde o aviso',
    texto:
      'Venha somente depois que o aplicativo indicar que o pacote está disponível para retirada.',
  },
  {
    titulo: 'Apresente o QR Code',
    texto: 'Mostre no balcão o QR Code da compra e retire o seu pacote.',
  },
]

function Retirada() {
  return (
    <section
      id="retirada"
      className={`secao ${estilos.fundo}`}
      aria-labelledby="retirada-titulo"
    >
      <div className="container">
        <TituloSecao id="retirada-titulo" etiqueta="Retirada">
          Como retirar sua compra
        </TituloSecao>

        {/* <ol>: lista ordenada, porque os passos têm sequência */}
        <ol className={estilos.passos}>
          {passos.map((passo, indice) => (
            <li
              key={passo.titulo}
              className={estilos.passo}
              data-revelar
              style={{ '--atraso': `${indice * 150}ms` }}
            >
              <span className={estilos.numero} aria-hidden="true">
                {indice + 1}
              </span>
              <div>
                <h3 className={estilos.passoTitulo}>{passo.titulo}</h3>
                <p className={estilos.passoTexto}>{passo.texto}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className={estilos.aviso} data-revelar>
          <p>
            <strong>Para retirar, basta o QR Code.</strong> Não é necessário
            apresentar documento.
          </p>
          <p>
            Qualquer pessoa com o QR Code pode retirar o pacote, então
            compartilhe-o apenas com quem você confia.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Retirada
