import estilos from './CartaoServico.module.css'

// Componente reutilizável: tudo o que muda entre os cartões chega por props.
function CartaoServico({ titulo, resumo, destaque, icone, ancora }) {
  return (
    <article className={estilos.cartao}>
      <span className={estilos.icone} aria-hidden="true">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={icone} />
        </svg>
      </span>
      <h3 className={estilos.titulo}>{titulo}</h3>
      <p className={estilos.resumo}>{resumo}</p>
      <p className={estilos.destaque}>{destaque}</p>
      <a href={ancora} className={estilos.link}>
        Saiba mais<span className="somente-leitor"> sobre {titulo}</span>
        <span aria-hidden="true"> →</span>
      </a>
    </article>
  )
}

export default CartaoServico
