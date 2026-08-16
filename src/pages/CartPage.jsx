import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../services/api'
import { useAuth } from '../hooks/useAuth'

export default function CartPage() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  const loadCart = async () => {
    if (!user) return
    try {
      const data = await apiRequest('/api/cart')
      setItems(data.items || [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadCart()
  }, [user])

  const updateQuantity = async (id, quantity) => {
    if (!user) return
    await apiRequest(`/api/cart/items/${id}`, {
      method: 'PATCH',
      body: { quantity },
    })
    loadCart()
  }

  const removeItem = async (id) => {
    if (!user) return
    await apiRequest(`/api/cart/items/${id}`, { method: 'DELETE' })
    loadCart()
  }

  if (!user) {
    return <div className="mx-auto max-w-2xl px-4 py-12 text-center text-gray-300">Inicia sesión para ver tu carrito.</div>
  }

  if (loading) {
    return <div className="mx-auto max-w-2xl px-4 py-12 text-center text-gray-300">Cargando carrito...</div>
  }

  const total = items.reduce((sum, item) => sum + Number(item.subtotal || 0), 0)

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-black text-white">Tu carrito</h1>
        <Link to="/" className="text-sm font-semibold text-red-300">Continuar comprando</Link>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#111111] p-8 text-center text-gray-300">
          El carrito está vacío. <Link to="/" className="font-bold text-red-300">Ir al menú</Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-[#111111] p-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">{item.nombre}</h3>
                  <p className="text-sm text-gray-400">Precio unitario: ${Number(item.unit_price).toFixed(2)}</p>
                </div>

                <div className="flex items-center gap-3">
                  <button onClick={() => updateQuantity(item.id, Number(item.quantity) - 1)} className="h-9 w-9 rounded-full bg-white text-black font-bold">-</button>
                  <span className="min-w-8 text-center font-bold text-white">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, Number(item.quantity) + 1)} className="h-9 w-9 rounded-full bg-red-600 text-white font-bold">+</button>
                  <button onClick={() => removeItem(item.id)} className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-200">Eliminar</button>
                </div>

                <div className="text-right">
                  <div className="text-sm text-gray-400">Subtotal</div>
                  <div className="text-xl font-black text-red-400">${Number(item.subtotal).toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>

          <aside className="rounded-3xl border border-red-600/30 bg-[#111111] p-6">
            <h2 className="text-xl font-black uppercase text-white">Resumen</h2>
            <div className="mt-5 space-y-3 text-gray-300">
              <div className="flex justify-between"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Envío</span><span>0.00</span></div>
              <div className="flex justify-between border-t border-white/10 pt-3 text-lg font-bold text-white"><span>Total</span><span>${total.toFixed(2)}</span></div>
            </div>
            <Link to="/checkout" className="mt-6 block w-full rounded-xl bg-red-600 px-4 py-3 text-center font-bold text-white">Finalizar compra</Link>
          </aside>
        </div>
      )}
    </div>
  )
}
