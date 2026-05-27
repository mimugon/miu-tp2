import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Auth() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLogin, setIsLogin] = useState(true)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError(error.message)
    } else {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) setError(error.message)
    }
  }

  return (
    <div className="auth-container">
      <h1>📝 To-Do App</h1>
      <h2>{isLogin ? 'Iniciar sesión' : 'Registrarse'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">
          {isLogin ? 'Entrar' : 'Registrarse'}
        </button>
      </form>
      {error && <p className="error">{error}</p>}
      <p>
        {isLogin ? '¿No tenés cuenta?' : '¿Ya tenés cuenta?'}
        <button className="link-btn" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Registrate' : 'Iniciá sesión'}
        </button>
      </p>
    </div>
  )
}