import { useAuth } from '../hooks/useAuth'

export default function Profile() {
  const { user } = useAuth()

  if (!user) {
    return <div className="mx-auto max-w-2xl px-4 py-12 text-center text-gray-300">Inicia sesión para ver tu perfil.</div>
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="rounded-3xl border border-white/10 bg-[#111111] p-8">
        <h1 className="text-3xl font-black text-white">Mi Perfil</h1>

        <div className="mt-8 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="text-gray-300">Nombre completo</span>
            <span className="font-semibold text-white">{user.nombre} {user.apellido}</span>
          </div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="text-gray-300">Cédula</span>
            <span className="font-semibold text-white">{user.cedula}</span>
          </div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="text-gray-300">Correo</span>
            <span className="font-semibold text-white">{user.email}</span>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-gray-400">
          Tu información se actualiza automáticamente al registrarte o hacer un pedido.
        </div>
      </div>
    </div>
  )
}
