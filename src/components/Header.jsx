import estilos from './Header.module.css'

// Itens da navegação: âncoras para as seções da página.
const itensNavegacao = [
  { id: 'servicos', rotulo: 'Serviços' },
  { id: 'retirada', rotulo: 'Retirada' },
  { id: 'devolucoes', rotulo: 'Devoluções' },
  { id: 'visitenos', rotulo: 'Como chegar' },
  { id: 'faq', rotulo: 'Dúvidas' },
]

// Contato confirmado pela operação (wa.me aceita só dígitos, com DDI 55).
const whatsapp = 'https://wa.me/5537920006788'

function Header() {
  return (
    <header id="topo" className={estilos.cabecalho}>
      <div className={`container ${estilos.conteudo}`}>
        <a href="#topo" className={estilos.marca}>
          <span className={estilos.marcaIcone} aria-hidden="true">
            D
          </span>
          <span className={estilos.marcaTexto}>
            <strong className={estilos.marcaNome}>Dany Beer</strong>
            <span className={estilos.marcaDescricao}>Conveniência</span>
          </span>
        </a>

        <nav aria-label="Navegação principal" className={estilos.nav}>
          <ul className={estilos.lista}>
            {itensNavegacao.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={estilos.link}>
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={whatsapp}
          className={estilos.cta}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp (abre em nova aba)"
        >
          WhatsApp
        </a>
      </div>
    </header>
  )
}

export default Header
