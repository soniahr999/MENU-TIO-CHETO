import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(form.email, form.password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-3xl border border-white/10 bg-[#111111] p-6 shadow-2xl shadow-red-900/20">
        <h1 className="mb-6 text-3xl font-black text-white">Iniciar sesión</h1>
        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block text-sm text-gray-300">
            Correo
            <input name="email" type="email" value={form.email} onChange={onChange} className="mt-2 w-full rounded-xl border border-white/10 bg-[#1a1a1a] p-3 text-white outline-none" placeholder="correo@ejemplo.com" required />
          </label>
          <label className="block text-sm text-gray-300">
            Contraseña
            <input name="password" type="password" value={form.password} onChange={onChange} className="mt-2 w-full rounded-xl border border-white/10 bg-[#1a1a1a] p-3 text-white outline-none" placeholder="********" required />
          </label>
          {error && <p className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
          <button type="submit" disabled={loading} className="w-full rounded-xl bg-red-600 px-4 py-3 font-bold text-white disabled:opacity-60">
            {loading ? 'Ingresando...' : 'Entrar'}
          </button>
        </form>
        <p className="mt-5 text-sm text-gray-300">
          ¿No tienes cuenta? <Link to="/register" className="font-semibold text-red-300">Regístrate</Link>
        </p>
      </div>
    </div>
  )
}
