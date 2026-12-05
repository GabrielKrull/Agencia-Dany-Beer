import { loja } from '../data/loja.js'
import estilos from './Hero.module.css'

const { logradouro, numero, bairro, cidade, uf } = loja.endereco
const enderecoCompleto = `${logradouro}, ${numero} — ${bairro}, ${cidade}/${uf}`

// Usa o link oficial, se houver; senão, monta uma busca com o endereço.
// encodeURIComponent protege espaços e acentos dentro da URL.
const linkMapa =
  loja.mapaUrl ??
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(enderecoCompleto)}`

function Hero() {
  return (
    <section className={estilos.hero} aria-labelledby="hero-titulo">
      <div className={`container ${estilos.conteudo}`}>
        <div>
          <p className={estilos.sobretitulo}>
            Ponto parceiro de logística do Mercado Livre
          </p>
          <h1 id="hero-titulo" className={estilos.titulo}>
            Retirada, despacho e devolução no bairro {bairro}
          </h1>
          <p className={estilos.texto}>
            Retire suas compras e despache suas vendas na {loja.nome}.
            Devoluções são recebidas quando o aplicativo indicar este endereço.
          </p>

          <div className={estilos.acoes}>
            <a href="#servicos" className={estilos.botaoPrincipal}>
              Ver serviços
            </a>
            <a
              href={linkMapa}
              className={estilos.botaoSecundario}
              target="_blank"
              rel="noopener noreferrer"
            >
              Como chegar
              <span className="somente-leitor"> (abre em nova aba)</span>
            </a>
          </div>
        </div>

        <div className={estilos.cartao}>
          <h2 className={estilos.cartaoTitulo}>Onde estamos</h2>
          <address className={estilos.endereco}>{enderecoCompleto}</address>

          <h2 className={estilos.cartaoTitulo}>Horário</h2>
          {/* <dl>: lista de pares "termo: descrição" */}
          <dl className={estilos.horario}>
            {loja.horario.map((periodo) => (
              <div key={periodo.dias} className={estilos.periodo}>
                <dt>{periodo.dias}</dt>
                <dd>{periodo.horarios}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default Hero
