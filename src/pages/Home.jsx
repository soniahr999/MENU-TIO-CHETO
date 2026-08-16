import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../services/api'

export default function Home() {
  const [catalog, setCatalog] = useState({ categories: [], products: [], combos: [] })
  const [selectedCategory, setSelectedCategory] = useState('Todo')
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        const data = await apiRequest('/api/catalog')
        setCatalog(data)
      } catch (error) {
        console.error(error)
      }
    }

    fetchCatalog()
  }, [])

  useEffect(() => {
    const token = localStorage.getItem('tio-cheto-token')
    if (!token) {
      setCartCount(0)
      return
    }

    apiRequest('/api/cart')
      .then((data) => setCartCount((data.items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0)))
      .catch(() => setCartCount(0))
  }, [])

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'Todo') return catalog.products
    return catalog.products.filter((product) => String(product.category_id) === String(selectedCategory))
  }, [catalog.products, selectedCategory])

  const addToCart = async (productId) => {
    const token = localStorage.getItem('tio-cheto-token')
    if (!token) {
      window.location.href = '/login'
      return
    }

    const res = await apiRequest('/api/cart/items', {
      method: 'POST',
      body: { productId, quantity: 1 },
    })

    setCartCount((value) => value + 1)
    alert(res.message)
  }

  const addComboToCart = async (comboId) => {
    const token = localStorage.getItem('tio-cheto-token')
    if (!token) {
      window.location.href = '/login'
      return
    }

    const res = await apiRequest('/api/cart/items', {
      method: 'POST',
      body: { comboId, quantity: 1 },
    })

    setCartCount((value) => value + 1)
    alert(res.message)
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <section className="mb-10 overflow-hidden rounded-[28px] border border-red-600/30 bg-gradient-to-r from-[#1a1a1a] via-[#111111] to-[#1d0b0b] p-6 shadow-2xl shadow-red-900/20">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.5em] text-red-400">Bienvenido</p>
            <h1 className="text-4xl font-black text-white md:text-6xl">MENÚ TÍO CHETO</h1>
          </div>
          <div className="rounded-2xl border border-red-600/40 bg-red-600/10 p-4 text-sm text-red-200">
            <div className="font-semibold">Pedido listo para disfrutar</div>
            <div className="mt-1">Combos, burgers y más</div>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-black uppercase tracking-wide text-white">Combos</h2>
          <Link to="/cart" className="rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white">TU CARRITO ({cartCount})</Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {catalog.combos.map((combo) => (
            <article key={combo.id} className="overflow-hidden rounded-3xl border border-white/10 bg-[#121212]">
              <img src={combo.image || '/images/combos/placeholder.svg'} alt={combo.nombre} className="h-48 w-full object-cover" />
              <div className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">{combo.nombre}</h3>
                    <p className="mt-1 text-sm text-gray-300">{combo.descripcion}</p>
                  </div>
                  <span className="text-lg font-black text-red-400">${Number(combo.precio).toFixed(2)}</span>
                </div>
                <button onClick={() => addComboToCart(combo.id)} className="w-full rounded-xl bg-red-600 px-4 py-3 font-bold text-white">Agregar al carrito</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-6">
        <h2 className="mb-4 text-2xl font-black uppercase tracking-wide text-white">Categorías</h2>
        <div className="mb-6 flex flex-wrap gap-3">
          <button onClick={() => setSelectedCategory('Todo')} className={`rounded-full border px-4 py-2 text-sm font-semibold ${selectedCategory === 'Todo' ? 'border-red-500 bg-red-600 text-white' : 'border-white/10 bg-[#121212] text-gray-200'}`}>
            Todo
          </button>
          {catalog.categories.map((category) => (
            <button key={category.id} onClick={() => setSelectedCategory(String(category.id))} className={`rounded-full border px-4 py-2 text-sm font-semibold ${selectedCategory === String(category.id) ? 'border-red-500 bg-red-600 text-white' : 'border-white/10 bg-[#121212] text-gray-200'}`}>
              {category.nombre}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <article key={product.id} className="overflow-hidden rounded-3xl border border-white/10 bg-[#121212]">
              <img src={product.image || '/images/productos/placeholder.svg'} alt={product.nombre} className="h-48 w-full object-cover" />
              <div className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">{product.nombre}</h3>
                    <p className="mt-1 text-sm text-gray-300">{product.descripcion}</p>
                  </div>
                  <span className="text-lg font-black text-red-400">${Number(product.precio).toFixed(2)}</span>
                </div>
                <button onClick={() => addToCart(product.id)} className="w-full rounded-xl bg-red-600 px-4 py-3 font-bold text-white">Agregar al carrito</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
