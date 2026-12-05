import { useEffect, useRef, useState } from 'react'
import { loja } from '../data/loja.js'
import estilos from './Header.module.css'

// Se existir src/assets/logo.(png|svg|webp), ela substitui o "D" provisório.
const [logo] = Object.values(
  import.meta.glob('../assets/logo.{png,svg,webp}', {
    eager: true,
    import: 'default',
  }),
)

// Itens da navegação: âncoras para as seções da página.
const itensNavegacao = [
  { id: 'servicos', rotulo: 'Serviços' },
  { id: 'retirada', rotulo: 'Retirada' },
  { id: 'devolucoes', rotulo: 'Devoluções' },
  { id: 'visitenos', rotulo: 'Como chegar' },
  { id: 'faq', rotulo: 'Dúvidas' },
]

// wa.me aceita só dígitos, com DDI — é assim que o número está em loja.js.
const whatsapp = `https://wa.me/${loja.contato.whatsapp}`

function Header() {
  // Estado: o menu mobile está aberto? Quando muda, o React redesenha o Header.
  const [menuAberto, setMenuAberto] = useState(false)
  // Ref: acesso direto ao botão no DOM, para devolver o foco a ele.
  const botaoMenu = useRef(null)

  // Efeito: escuta a tecla Esc somente enquanto o menu está aberto.
  useEffect(() => {
    if (!menuAberto) return

    function aoPressionarTecla(evento) {
      if (evento.key === 'Escape') {
        setMenuAberto(false)
        botaoMenu.current.focus()
      }
    }

    document.addEventListener('keydown', aoPressionarTecla)
    // Limpeza: remove o ouvinte quando o menu fecha.
    return () => document.removeEventListener('keydown', aoPressionarTecla)
  }, [menuAberto])

  function fecharMenu() {
    setMenuAberto(false)
  }

  // Teclado: se o foco sair do cabeçalho, o menu fecha para não cobrir a página.
  function aoPerderFoco(evento) {
    const destino = evento.relatedTarget
    if (destino && !evento.currentTarget.contains(destino)) fecharMenu()
  }

  return (
    <header id="topo" className={estilos.cabecalho} onBlur={aoPerderFoco}>
      <div className={`container ${estilos.conteudo}`}>
        <a href="#topo" className={estilos.marca} onClick={fecharMenu}>
          {logo ? (
            <img src={logo} alt="" className={estilos.marcaImagem} />
          ) : (
            <span className={estilos.marcaIcone} aria-hidden="true">
              D
            </span>
          )}
          <span className={estilos.marcaTexto}>
            <strong className={estilos.marcaNome}>Dany Beer</strong>
            <span className={estilos.marcaDescricao}>Conveniência</span>
          </span>
        </a>

        {/* Só aparece no mobile (ver CSS) */}
        <button
          ref={botaoMenu}
          type="button"
          className={estilos.botaoMenu}
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          aria-label="Menu"
          onClick={() => setMenuAberto((aberto) => !aberto)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path
              d={menuAberto ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'}
            />
          </svg>
        </button>

        <nav
          id="menu-principal"
          aria-label="Navegação principal"
          className={`${estilos.nav} ${menuAberto ? estilos.navAberta : ''}`}
        >
          <ul className={estilos.lista}>
            {itensNavegacao.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={estilos.link}
                  onClick={fecharMenu}
                >
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={whatsapp}
          className={`botao botao-amarelo ${estilos.cta}`}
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
