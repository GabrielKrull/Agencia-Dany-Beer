import { enderecoCompleto, linkMapa } from '../data/endereco.js'
import { loja } from '../data/loja.js'
import estilos from './Footer.module.css'

// 5537920006788 -> (37) 92000-6788
function formatarTelefone(digitos) {
  return digitos.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')
}

const anoAtual = new Date().getFullYear()

function Footer() {
  return (
    <footer className={estilos.rodape}>
      <div className={`container ${estilos.grade}`}>
        <div>
          <p className={estilos.nome}>{loja.nome}</p>
          <p>{loja.descricao}</p>
        </div>

        <div>
          <h2 className={estilos.titulo}>Contato</h2>
          <p>
            WhatsApp:{' '}
            <a
              href={`https://wa.me/${loja.contato.whatsapp}`}
              className={estilos.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {formatarTelefone(loja.contato.whatsapp)}
              <span className="somente-leitor"> (abre em nova aba)</span>
            </a>
          </p>
          <address className={estilos.endereco}>
            <a
              href={linkMapa}
              className={estilos.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {enderecoCompleto}
              <span className="somente-leitor"> (abre em nova aba)</span>
            </a>
          </address>
        </div>

        <div>
          <h2 className={estilos.titulo}>Horário</h2>
          {loja.horario.map((periodo) => (
            <p key={periodo.dias}>
              {periodo.dias}: {periodo.horarios}
            </p>
          ))}
        </div>
      </div>

      <div className={`container ${estilos.base}`}>
        <p>
          © {anoAtual} {loja.nome}. Este não é um site oficial do Mercado Livre.
        </p>
        <a href="#topo" className={estilos.link}>
          Voltar ao topo
        </a>
      </div>
    </footer>
  )
}

export default Footer
