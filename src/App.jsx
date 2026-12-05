import Devolucoes from './components/Devolucoes.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Localizacao from './components/Localizacao.jsx'
import Retirada from './components/Retirada.jsx'
import Servicos from './components/Servicos.jsx'
import Vendedores from './components/Vendedores.jsx'
import { useRevelar } from './hooks/useRevelar.js'

function App() {
  useRevelar()

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Servicos />
        <Retirada />
        <Vendedores />
        <Devolucoes />
        <Localizacao />
        <Faq />
      </main>

      <Footer />
    </>
  )
}

export default App
