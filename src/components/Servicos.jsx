import { servicos } from '../data/servicos.js'
import CartaoServico from './CartaoServico.jsx'
import TituloSecao from './TituloSecao.jsx'
import estilos from './Servicos.module.css'

function Servicos() {
  return (
    <section
      id="servicos"
      className="secao"
      aria-labelledby="servicos-titulo"
    >
      <div className="container">
        <TituloSecao id="servicos-titulo" etiqueta="Serviços">
          O que você resolve aqui
        </TituloSecao>
        <ul className={estilos.grade}>
          {servicos.map(({ id, ...dados }) => (
            <li key={id}>
              <CartaoServico {...dados} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Servicos
