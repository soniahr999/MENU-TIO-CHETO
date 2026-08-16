import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiRequest } from '../../services/api'
import { useAuth } from '../../hooks/useAuth'

export default function OrdersAdmin() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user?.is_admin) {
      navigate('/')
      return
    }

    apiRequest('/api/admin/orders')
      .then((data) => setOrders(data.orders || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }, [user, navigate])

  const changeStatus = async (orderId, newStatus) => {
    try {
      await apiRequest(`/api/admin/orders/${orderId}/status`, {
        method: 'PATCH',
        body: { status: newStatus },
      })

      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, estado: newStatus } : o))
      )
    } catch (error) {
      alert(`Error al actualizar: ${error.message}`)
    }
  }

  if (loading) {
    return <div className="mx-auto max-w-5xl px-4 py-10 text-gray-300">Cargando pedidos...</div>
  }

  if (!user?.is_admin) {
    return <div className="mx-auto max-w-5xl px-4 py-10 text-center text-gray-300">Acceso denegado</div>
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-black text-white">Cocina 🍳 - Pedidos</h1>

      {orders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/10 bg-[#111111] p-8 text-center text-gray-300">
          No hay pedidos pendientes.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="rounded-3xl border border-white/10 bg-[#111111] p-5">
              <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                <div className="flex-1">
                  <div className="text-sm uppercase tracking-[0.2em] text-red-400">Pedido #{order.numero_pedido}</div>
                  <div className="mt-1 font-bold text-white">{order.cliente}</div>
                  <div className="mt-1 text-sm text-gray-400">{order.telefono} • {order.etapa_mz}</div>
                  <div className="mt-2 text-xs text-gray-500">{new Date(order.created_at).toLocaleString('es-EC')}</div>
                </div>

                <div className="flex w-full flex-col gap-3 md:w-auto">
                  <div className="text-lg font-black text-white">
                    ${Number(order.total).toFixed(2)}
                  </div>
                  <select
                    value={order.estado}
                    onChange={(event) => changeStatus(order.id, event.target.value)}
                    className="rounded-lg border border-white/10 bg-[#1a1a1a] px-3 py-2 text-white outline-none"
                  >
                    <option value="Pendiente">Pendiente</option>
                    <option value="En preparación">En preparación</option>
                    <option value="Listo">Listo</option>
                    <option value="Entregado">Entregado</option>
                    <option value="Cancelado">Cancelado</option>
                  </select>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                {(order.items || []).map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm text-gray-300">
                    <span>{item.nombre} x {item.quantity}</span>
                    <span>${Number(item.subtotal).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {order.sugerencia && (
                <div className="mt-3 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-sm text-yellow-100">
                  <div className="font-bold">Nota:</div>
                  <div>{order.sugerencia}</div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
