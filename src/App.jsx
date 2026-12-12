import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Landing from './pages/Landing'

export default App

function App() {
  const [pagina, setPagina] = useState('inicio')

  return (
    <>
      <Header setPagina={setPagina} />
      <main>
        {pagina === 'inicio' && <Landing />}
      </main>
      <Footer />
    </>
  )
}