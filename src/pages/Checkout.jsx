import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiRequest } from '../services/api'
import { useAuth } from '../hooks/useAuth'

export default function Checkout() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [items, setItems] = useState([])
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    cedula: '',
    telefono: '',
    etapaMz: '',
    correo: '',
    formaPago: 'Efectivo',
    sugerencia: '',
  })
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) return

    apiRequest('/api/cart')
      .then((data) => setItems(data.items || []))
      .catch(() => setItems([]))

    setForm((current) => ({
      ...current,
      nombre: user.nombre || '',
      apellido: user.apellido || '',
      cedula: user.cedula || '',
      correo: user.email || '',
    }))
  }, [user])

  if (!user) {
    return <div className="mx-auto max-w-2xl px-4 py-12 text-center text-gray-300">Inicia sesión para realizar el pedido.</div>
  }

  const total = items.reduce((sum, item) => sum + Number(item.subtotal || 0), 0)

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      let comprobantePath = null
      if (file) {
        const formData = new FormData()
        formData.append('file', file)
        const upload = await fetch('/api/upload/comprobante', {
          method: 'POST',
          headers: { Authorization: `Bearer ${localStorage.getItem('tio-cheto-token')}` },
          body: formData,
        })
        const uploadJson = await upload.json()
        if (!upload.ok) throw new Error(uploadJson.message || 'No se pudo subir el comprobante')
        comprobantePath = uploadJson.url
      }

      const payload = {
        ...form,
        cedula: String(form.cedula).trim(),
        comprobantePath,
      }

      const res = await apiRequest('/api/orders', {
        method: 'POST',
        body: payload,
      })

      alert(`Pedido creado correctamente. Número: ${res.order.numero_pedido}`)
      navigate('/orders')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-6 rounded-3xl border border-white/10 bg-[#111111] p-6">
        <h1 className="text-3xl font-black text-white">Finalizar compra</h1>
        <p className="mt-2 text-gray-300">Total a pagar: <span className="font-black text-red-400">${total.toFixed(2)}</span></p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <form onSubmit={submit} className="space-y-4 rounded-3xl border border-white/10 bg-[#111111] p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm text-gray-300">
              Nombre
              <input value={form.nombre} onChange={(event) => setForm({ ...form, nombre: event.target.value })} className="mt-2 w-full rounded-xl border border-white/10 bg-[#1a1a1a] p-3 text-white outline-none" required />
            </label>
            <label className="block text-sm text-gray-300">
              Apellido
              <input value={form.apellido} onChange={(event) => setForm({ ...form, apellido: event.target.value })} className="mt-2 w-full rounded-xl border border-white/10 bg-[#1a1a1a] p-3 text-white outline-none" required />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm text-gray-300">
              Cédula
              <input value={form.cedula} onChange={(event) => setForm({ ...form, cedula: event.target.value })} className="mt-2 w-full rounded-xl border border-white/10 bg-[#1a1a1a] p-3 text-white outline-none" required />
            </label>
            <label className="block text-sm text-gray-300">
              Número de teléfono
              <input value={form.telefono} onChange={(event) => setForm({ ...form, telefono: event.target.value })} className="mt-2 w-full rounded-xl border border-white/10 bg-[#1a1a1a] p-3 text-white outline-none" required />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm text-gray-300">
              Etapa y MZ
              <input value={form.etapaMz} onChange={(event) => setForm({ ...form, etapaMz: event.target.value })} className="mt-2 w-full rounded-xl border border-white/10 bg-[#1a1a1a] p-3 text-white outline-none" required />
            </label>
            <label className="block text-sm text-gray-300">
              Correo
              <input type="email" value={form.correo} onChange={(event) => setForm({ ...form, correo: event.target.value })} className="mt-2 w-full rounded-xl border border-white/10 bg-[#1a1a1a] p-3 text-white outline-none" required />
            </label>
          </div>

          <label className="block text-sm text-gray-300">
            Forma de pago
            <select value={form.formaPago} onChange={(event) => setForm({ ...form, formaPago: event.target.value })} className="mt-2 w-full rounded-xl border border-white/10 bg-[#1a1a1a] p-3 text-white outline-none">
              <option value="Efectivo">Efectivo</option>
              <option value="Transferencia">Transferencia</option>
            </select>
          </label>

          {form.formaPago === 'Transferencia' && (
            <div className="rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-100">
              <div className="font-bold">Cuenta para transferencia</div>
              <div>Galan Celno Jose Adrian</div>
              <div>Banco Guayaquil</div>
              <div>Ahorro #0024528230</div>
              <div>CI: 0913390159</div>
              <div>agalansud@gmail.com</div>
            </div>
          )}

          <label className="block text-sm text-gray-300">
            Comprobante
            <input type="file" accept="image/*" onChange={(event) => setFile(event.target.files?.[0] || null)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#1a1a1a] p-3 text-white" />
          </label>

          <label className="block text-sm text-gray-300">
            Sugerencia
            <textarea value={form.sugerencia} onChange={(event) => setForm({ ...form, sugerencia: event.target.value })} className="mt-2 min-h-28 w-full rounded-xl border border-white/10 bg-[#1a1a1a] p-3 text-white outline-none" placeholder="Sin cebolla, extra salsa, etc." />
          </label>

          {error && <p className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}

          <button type="submit" disabled={loading || items.length === 0} className="w-full rounded-xl bg-red-600 px-4 py-3 font-bold text-white disabled:opacity-50">
            {loading ? 'Confirmando pedido...' : 'Confirmar y enviar pedido'}
          </button>
        </form>

        <aside className="rounded-3xl border border-white/10 bg-[#111111] p-6">
          <h2 className="text-xl font-black uppercase text-white">Resumen del pedido</h2>
          <div className="mt-4 space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b border-white/10 pb-2 text-sm text-gray-300">
                <span>{item.nombre} x {item.quantity}</span>
                <span>${Number(item.subtotal).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between text-lg font-black text-white">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </div>
  )
}
