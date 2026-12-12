export default Header

function Header({ setPagina }) {
  return (
    <header>
      <p>Tomás Pitaluga · Portafolio</p>
      <nav>
        <button onClick={() => setPagina('inicio')}>Inicio</button>
        <button onClick={() => setPagina('proyectos')}>Proyectos</button>
        <button onClick={() => setPagina('contacto')}>Contacto</button>
        <button onClick={() => setPagina('newsletter')}>Newsletter</button>
      </nav>
    </header>
  )
}