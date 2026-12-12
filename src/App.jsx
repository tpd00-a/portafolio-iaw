import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import Proyectos from './pages/Proyectos'
import Contacto from './pages/Contacto'
import Newsletter from './pages/Newsletter'

export default App

function App() {
  const [pagina, setPagina] = useState('inicio')

  return (
    <>
      <Header setPagina={setPagina} />
      <main>
        {pagina === 'inicio' && <Landing />}
        {pagina === 'proyectos' && <Proyectos />}
        {pagina === 'contacto' && <Contacto />}
        {pagina === 'newsletter' && <Newsletter />}
      </main>
      <Footer />
    </>
  )
}