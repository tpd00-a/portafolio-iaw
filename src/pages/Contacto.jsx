import { useState, useEffect } from 'react'
import { useImmer } from 'use-immer'

export default Contacto

const vacio = { nombre: '', email: '', mensaje: '' }

function Contacto() {
  const [form, setForm] = useImmer(vacio)
  const [enviado, setEnviado] = useState(false)

  useEffect(() => {
    document.title = 'Contacto | Tomás Pitaluga'
  }, [])

  function cambiar(e) {
    const { name, value } = e.target
    setForm((draft) => {
      draft[name] = value
    })
  }

  function enviar(e) {
    e.preventDefault()
    setEnviado(true)
    setForm(vacio)
  }

  return (
    <section>
      <h1>Contacto</h1>
      <p>Escríbeme para hablar de un puesto o de un proyecto.</p>

      <form onSubmit={enviar}>
        <label>
          Nombre
          <input name="nombre" value={form.nombre} onChange={cambiar} required />
        </label>
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={cambiar} required />
        </label>
        <label>
          Mensaje
          <textarea name="mensaje" value={form.mensaje} onChange={cambiar} required />
        </label>
        <button type="submit">Enviar</button>
      </form>

      {enviado && <p>Mensaje enviado (demo). Gracias.</p>}
    </section>
  )
}