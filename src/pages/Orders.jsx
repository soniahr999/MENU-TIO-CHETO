import { useEffect, useState } from 'react'
import { apiRequest } from '../services/api'
import { useAuth } from '../hooks/useAuth'

export default function Orders() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    apiRequest('/api/orders')
      .then((data) => setOrders(data.orders || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }, [user])

  if (!user) {
    return <div className="mx-auto max-w-2xl px-4 py-12 text-center text-gray-300">Inicia sesión para ver tus pedidos.</div>
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-black text-white">Mis pedidos</h1>

      {loading ? (
        <div className="rounded-3xl border border-white/10 bg-[#111111] p-6 text-gray-300">Cargando pedidos...</div>
      ) : orders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/10 bg-[#111111] p-8 text-center text-gray-300">
          Aún no tienes pedidos confirmados.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="rounded-3xl border border-white/10 bg-[#111111] p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="text-sm uppercase tracking-[0.2em] text-red-400">Pedido #{order.numero_pedido}</div>
                  <div className="mt-1 text-gray-400">{new Date(order.created_at).toLocaleString('es-EC')}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-black text-white">${Number(order.total).toFixed(2)}</div>
                  <div className="text-sm text-yellow-300">{order.estado}</div>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {(order.items || []).map((item) => (
                  <div key={item.id} className="flex items-center justify-between border-b border-white/10 pb-2 text-sm text-gray-300">
                    <span>{item.nombre} x {item.quantity}</span>
                    <span>${Number(item.precio_total || item.subtotal || 0).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
