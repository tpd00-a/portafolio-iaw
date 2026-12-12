import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'

export default App

function App() {
  const [pagina, setPagina] = useState('inicio')

  return (
    <>
      <Header setPagina={setPagina} />
      <main>
        <p>Página actual: {pagina}</p>
      </main>
      <Footer />
    </>
  )
}