import { useState, useEffect } from 'react'
import { useImmer } from 'use-immer'

export default Newsletter

function Newsletter() {
  const [email, setEmail] = useState('')
  const [suscriptores, setSuscriptores] = useImmer([])

  useEffect(() => {
    document.title = 'Newsletter | Tomás Pitaluga'
  }, [])

  function suscribirse(e) {
    e.preventDefault()
    if (!suscriptores.includes(email)) {
      setSuscriptores((draft) => {
        draft.push(email)
      })
    }
    setEmail('')
  }

  return (
    <section>
      <h1>Newsletter mensual</h1>
      <p>Cada mes recibirás novedades de mis proyectos y de mi formación en sistemas.</p>

      <form onSubmit={suscribirse}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@email.com"
          required
        />
        <button type="submit">Suscribirme</button>
      </form>

      <h2>Suscritos ({suscriptores.length})</h2>
      <ul>
        {suscriptores.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </section>
  )
}