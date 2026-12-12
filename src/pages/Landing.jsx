import { useState, useEffect } from 'react'
import perfil from '../data/perfil.json'

export default Landing

function Landing() {
  const [verTodo, setVerTodo] = useState(false)

  useEffect(() => {
    document.title = 'Tomás Pitaluga | Portafolio'
  }, [])

  const experiencia = verTodo ? perfil.experiencia : perfil.experiencia.slice(0, 2)

  return (
    <section>
      <img src="/img/banner.svg" alt="Ventana de terminal con el usuario tomas y sus intereses: ciberseguridad, Linux y software libre" />
      <h1>{perfil.nombre}</h1>
      <p className="rol">{perfil.rol} · {perfil.ubicacion}</p>
      <p>{perfil.presentacion}</p>

      <h2>Habilidades</h2>
      <ul className="etiquetas">
        {perfil.habilidades.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <h2>Intereses</h2>
      <ul className="etiquetas">
        {perfil.intereses.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>

      <h2>Experiencia</h2>
      <ul>
        {experiencia.map((e) => (
          <li key={e.empresa}>
            <strong>{e.puesto}</strong> · {e.empresa} ({e.anio})
            <p>{e.descripcion}</p>
          </li>
        ))}
      </ul>
      <button onClick={() => setVerTodo(!verTodo)}>
        {verTodo ? 'Ver menos' : 'Ver toda la experiencia'}
      </button>

      <h2>Formación</h2>
      <ul>
        {perfil.formacion.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <h2>Idiomas</h2>
      <ul className="etiquetas">
        {perfil.idiomas.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </section>
  )
}