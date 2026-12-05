import { loja } from '../data/loja.js'
import estilos from './Vendedores.module.css'
import TituloSecao from './TituloSecao.jsx'

// Link do WhatsApp já com mensagem pronta (o cliente ainda pode editar).
const mensagem = 'Olá! Tenho uma dúvida sobre despacho de vendas.'
const linkWhatsapp = `https://wa.me/${loja.contato.whatsapp}?text=${encodeURIComponent(mensagem)}`

function Vendedores() {
  return (
    <section
      id="vendedores"
      className={`secao ${estilos.fundo}`}
      aria-labelledby="vendedores-titulo"
    >
      <div className={`container ${estilos.conteudo}`}>
        <TituloSecao
          id="vendedores-titulo"
          etiqueta="Despacho de vendas"
          texto="Mora na cidade e vende pelo Mercado Livre? Traga seus pacotes preparados. A coleta logística passa aqui, recolhe e leva para a próxima etapa da entrega."
          claro
        >
          Para quem vende em {loja.endereco.cidade}
        </TituloSecao>

        <div className={estilos.contato} data-revelar="direita">
          <p>Ficou com dúvida sobre o despacho?</p>
          <a
            href={linkWhatsapp}
            className="botao botao-amarelo"
            target="_blank"
            rel="noopener noreferrer"
          >
            Perguntar no WhatsApp
            <span className="somente-leitor"> (abre em nova aba)</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Vendedores
