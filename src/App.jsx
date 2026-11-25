import Header from './components/Header.jsx'
import { loja } from './data/loja.js'

function App() {
  // Renderização condicional: enquanto o dado estiver pendente (null),
  // exibimos um estado provisório em vez de inventar o endereço.
  const cidade = loja.endereco.cidade ?? 'Endereço a confirmar'

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo" tabIndex={-1}>
        <h1>{loja.nome}</h1>
        <p>{loja.descricao}</p>
        <p>Cidade: {cidade}</p>
      </main>
    </>
  )
}

export default App
