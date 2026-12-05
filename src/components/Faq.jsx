import { perguntas } from '../data/perguntas.js'
import estilos from './Faq.module.css'
import TituloSecao from './TituloSecao.jsx'

function Faq() {
  return (
    <section id="faq" className="secao" aria-labelledby="faq-titulo">
      <div className={`container ${estilos.conteudo}`}>
        <TituloSecao id="faq-titulo" etiqueta="Perguntas">
          Dúvidas frequentes
        </TituloSecao>

        {/* <details>: abre e fecha sozinho, sem estado no React */}
        {perguntas.map(({ pergunta, resposta }, indice) => (
          <details
            key={pergunta}
            className={estilos.item}
            data-revelar
            style={{ '--atraso': `${indice * 70}ms` }}
          >
            <summary className={estilos.pergunta}>{pergunta}</summary>
            <p className={estilos.resposta}>{resposta}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default Faq
