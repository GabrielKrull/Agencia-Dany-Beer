import { enderecoCompleto, linkMapa } from '../data/endereco.js'
import { loja } from '../data/loja.js'
import estilos from './Hero.module.css'

// Fatos confirmados, resumidos para leitura rápida.
const garantias = [
  'Retirada com QR Code',
  'Sem precisar de documento',
  'Aberto de segunda a sábado',
]

function Hero() {
  return (
    <section className={estilos.hero} aria-labelledby="hero-titulo">
      <div className={`container ${estilos.conteudo}`}>
        <div>
          <p className={estilos.selo}>
            Ponto parceiro de logística do Mercado Livre
          </p>
          <h1 id="hero-titulo" className={estilos.titulo}>
            Retirada, despacho e{' '}
            <span className={estilos.realce}>devolução.</span>
          </h1>
          <p className={estilos.texto}>
            Retire suas compras e despache suas vendas na {loja.nome}.
            Devoluções são recebidas quando o aplicativo indicar este endereço.
          </p>

          <div className={estilos.acoes}>
            <a href="#servicos" className="botao botao-amarelo">
              Ver serviços
            </a>
            <a
              href={linkMapa}
              className="botao botao-contorno"
              target="_blank"
              rel="noopener noreferrer"
            >
              Como chegar
              <span className="somente-leitor"> (abre em nova aba)</span>
            </a>
          </div>

          <ul className={estilos.garantias}>
            {garantias.map((garantia) => (
              <li key={garantia}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                {garantia}
              </li>
            ))}
          </ul>
        </div>

        <div className={estilos.cartao}>
          <h2 className={estilos.cartaoTitulo}>Onde estamos</h2>
          <address className={estilos.endereco}>{enderecoCompleto}</address>

          <h2 className={estilos.cartaoTitulo}>Horário</h2>
          <dl>
            {loja.horario.map((periodo) => (
              <div key={periodo.dias} className={estilos.periodo}>
                <dt>{periodo.dias}</dt>
                <dd>{periodo.horarios}</dd>
              </div>
            ))}
          </dl>

          <a
            href={`https://wa.me/${loja.contato.whatsapp}`}
            className={`botao botao-azul ${estilos.cartaoBotao}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tirar dúvida no WhatsApp
            <span className="somente-leitor"> (abre em nova aba)</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
