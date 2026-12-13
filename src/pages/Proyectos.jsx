import { useState, useEffect } from 'react'
import proyectos from '../data/proyectos.json'

export default Proyectos

const filtros = ['Todos', 'Seguridad', 'Linux', 'Bash', 'Python', 'PowerShell', 'Redes', 'React']

function Proyectos() {
  const [filtro, setFiltro] = useState('Todos')
  const [orden, setOrden] = useState('recientes')

  useEffect(() => {
    document.title = 'Proyectos | Tomás Pitaluga'
  }, [])

  const visibles =
    filtro === 'Todos'
      ? proyectos
      : proyectos.filter((p) => p.tecnologias.includes(filtro))

  // sort cambia el array original, así que ordenamos una copia
  const ordenados = [...visibles]
  if (orden === 'recientes') {
    ordenados.sort((a, b) => b.fecha.localeCompare(a.fecha))
  } else if (orden === 'antiguos') {
    ordenados.sort((a, b) => a.fecha.localeCompare(b.fecha))
  } else {
    ordenados.sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'))
  }

  return (
    <section>
      <h1>Proyectos</h1>

      <div className="filtros">
        {filtros.map((f) => (
          <button key={f} onClick={() => setFiltro(f)}>
            {f}
          </button>
        ))}
      </div>

      <label className="orden">
        Ordenar por
        <select value={orden} onChange={(e) => setOrden(e.target.value)}>
          <option value="recientes">Más recientes</option>
          <option value="antiguos">Más antiguos</option>
          <option value="az">Nombre (A-Z)</option>
        </select>
      </label>

      <p>Proyectos mostrados: {ordenados.length}</p>

      {ordenados.map((p) => (
        <article key={p.id}>
          <img src={`/img/proyectos/proyecto-${p.id}.svg`} alt={`Ilustración del proyecto ${p.titulo}`} />  
          <h2>{p.titulo}</h2>
          <p>{new Date(p.fecha).toLocaleDateString('es-ES')} · {p.tecnologias.join(' · ')}</p>
          <p>{p.descripcion}</p>
        </article>
      ))}
    </section>
  )
}