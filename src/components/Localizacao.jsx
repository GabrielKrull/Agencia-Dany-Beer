import { enderecoCompleto, linkMapa } from '../data/endereco.js'
import { loja } from '../data/loja.js'
import estilos from './Localizacao.module.css'
import TituloSecao from './TituloSecao.jsx'

// Dado pendente (null) aparece marcado como "a confirmar", nunca inventado.
function Dado({ valor }) {
  return valor ?? <span className={estilos.pendente}>A confirmar</span>
}

function Localizacao() {
  return (
    <section
      id="visitenos"
      className={`secao ${estilos.fundo}`}
      aria-labelledby="visitenos-titulo"
    >
      <div className="container">
        <TituloSecao id="visitenos-titulo" etiqueta="Localização">
          Como chegar
        </TituloSecao>

        <div className={estilos.grade}>
          <div className={estilos.bloco} data-revelar="esquerda">
            <h3>Endereço</h3>
            <address className={estilos.endereco}>{enderecoCompleto}</address>
            <p>
              CEP: <Dado valor={loja.endereco.cep} />
            </p>
            <p>
              Ponto de referência: <Dado valor={loja.endereco.referencia} />
            </p>
            <a
              href={linkMapa}
              className={`botao botao-azul ${estilos.botaoMapa}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir no Google Maps
              <span className="somente-leitor"> (abre em nova aba)</span>
            </a>
          </div>

          <div className={estilos.bloco} data-revelar="direita">
            <h3>Horário de funcionamento</h3>
            <dl>
              {loja.horario.map((periodo) => (
                <div key={periodo.dias} className={estilos.periodo}>
                  <dt>{periodo.dias}</dt>
                  <dd>{periodo.horarios}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Localizacao
