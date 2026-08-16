import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-20 border-b border-red-600/40 bg-[#111111]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 font-black text-black">TC</div>
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-red-400">Tío Cheto</div>
            <div className="text-sm font-bold text-white">MENÚ DIGITAL</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/" className="text-sm text-gray-300 transition hover:text-white">Menú</Link>
          {user ? (
            <>
              <Link to="/profile" className="text-sm text-gray-300 transition hover:text-white">Perfil</Link>
              <Link to="/orders" className="text-sm text-gray-300 transition hover:text-white">Mis pedidos</Link>
              {user.is_admin && <Link to="/admin/orders" className="text-sm text-red-300">Cocina</Link>}
            </>
          ) : (
            <Link to="/login" className="text-sm text-gray-300 transition hover:text-white">Iniciar sesión</Link>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <button onClick={handleLogout} className="rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white">Cerrar sesión</button>
          ) : (
            <Link to="/login" className="rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white">Entrar</Link>
          )}
          <Link to="/cart" className="rounded-md bg-white px-3 py-2 text-sm font-bold text-black">TU CARRITO</Link>
        </div>
      </div>
    </header>
  )
}
