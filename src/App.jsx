import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'

function App() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo" tabIndex={-1}>
        <Hero />
      </main>
    </>
  )
}

export default App
