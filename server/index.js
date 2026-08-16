import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { getDb, getSeedCounts } from './db.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const app = express()
const PORT = process.env.PORT || 4000
const JWT_SECRET = process.env.JWT_SECRET || 'tio-cheto-secret-key'
const db = getDb()

const publicDir = path.join(__dirname, '..', 'public')
const uploadDir = path.join(__dirname, '..', 'uploads')
fs.mkdirSync(uploadDir, { recursive: true })

app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static(uploadDir))
app.use('/images', express.static(path.join(publicDir, 'images')))

function signToken(user) {
  return jwt.sign({ id: user.id, email: user.email, is_admin: !!user.is_admin }, JWT_SECRET, { expiresIn: '7d' })
}

function authRequired(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null

  if (!token) {
    return res.status(401).json({ message: 'Token requerido.' })
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET)
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(payload.id)
    if (!user) return res.status(401).json({ message: 'Usuario no válido.' })
    req.user = user
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Token inválido.' })
  }
}

function requireAdmin(req, res, next) {
  if (!req.user || !req.user.is_admin) {
    return res.status(403).json({ message: 'No tienes permisos de cocinero.' })
  }
  next()
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || '.jpg'
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`
    cb(null, unique)
  },
})

const upload = multer({ storage })

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, message: 'API de Tío Cheto activa', counts: getSeedCounts() })
})

app.get('/api/catalog', (_req, res) => {
  const categories = db.prepare('SELECT * FROM categories ORDER BY id ASC').all()
  const products = db.prepare('SELECT * FROM products WHERE activo = 1 ORDER BY id ASC').all()
  const combos = db.prepare('SELECT * FROM combos WHERE activo = 1 ORDER BY id ASC').all()

  res.json({
    categories,
    products,
    combos,
  })
})

app.post('/api/auth/register', async (req, res) => {
  const { nombre, apellido, cedula, email, password } = req.body || {}

  if (!nombre || !apellido || !cedula || !email || !password) {
    return res.status(400).json({ message: 'Todos los campos son obligatorios.' })
  }

  if (String(password).length < 6) {
    return res.status(400).json({ message: 'La contraseña debe tener al menos 6 caracteres.' })
  }

  const cleanedCedula = String(cedula).trim()
  const cleanedEmail = String(email).trim().toLowerCase()

  const exists = db.prepare('SELECT id FROM users WHERE cedula = ? OR email = ?').get(cleanedCedula, cleanedEmail)
  if (exists) {
    return res.status(409).json({ message: 'Ya existe un usuario con esa cédula o correo.' })
  }

  const passwordHash = await bcrypt.hash(String(password), 10)
  const result = db.prepare('INSERT INTO users (nombre, apellido, cedula, email, password_hash) VALUES (?, ?, ?, ?, ?)').run(
    String(nombre).trim(),
    String(apellido).trim(),
    cleanedCedula,
    cleanedEmail,
    passwordHash,
  )

  const user = db.prepare('SELECT id, nombre, apellido, cedula, email, is_admin FROM users WHERE id = ?').get(result.lastInsertRowid)
  const token = signToken(user)

  return res.status(201).json({ token, user })
})

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {}

  if (!email || !password) {
    return res.status(400).json({ message: 'Correo y contraseña requeridos.' })
  }

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(String(email).trim().toLowerCase())
  if (!user) {
    return res.status(401).json({ message: 'Credenciales no válidas.' })
  }

  const valid = await bcrypt.compare(String(password), user.password_hash)
  if (!valid) {
    return res.status(401).json({ message: 'Credenciales no válidas.' })
  }

  const safeUser = {
    id: user.id,
    nombre: user.nombre,
    apellido: user.apellido,
    cedula: user.cedula,
    email: user.email,
    is_admin: !!user.is_admin,
  }

  return res.json({ token: signToken(safeUser), user: safeUser })
})

app.get('/api/auth/me', authRequired, (req, res) => {
  const { id, nombre, apellido, cedula, email, is_admin } = req.user
  res.json({ user: { id, nombre, apellido, cedula, email, is_admin: !!is_admin } })
})

app.get('/api/cart', authRequired, (req, res) => {
  const items = db.prepare('SELECT * FROM cart_items WHERE user_id = ? ORDER BY id DESC').all(req.user.id)
  const total = items.reduce((sum, item) => sum + Number(item.subtotal || 0), 0)
  res.json({ items, total })
})

app.post('/api/cart/items', authRequired, (req, res) => {
  const { productId, comboId, quantity = 1 } = req.body || {}
  const qty = Number(quantity) || 1

  if (!productId && !comboId) {
    return res.status(400).json({ message: 'Debes indicar un producto o combo.' })
  }

  const dbItem = productId
    ? db.prepare('SELECT * FROM products WHERE id = ? AND activo = 1').get(Number(productId))
    : db.prepare('SELECT * FROM combos WHERE id = ? AND activo = 1').get(Number(comboId))

  if (!dbItem) {
    return res.status(404).json({ message: 'Producto o combo no encontrado.' })
  }

  const itemName = dbItem.nombre
  const unitPrice = Number(dbItem.precio)
  const existing = db.prepare(
    'SELECT * FROM cart_items WHERE user_id = ? AND ((product_id = ?) OR (combo_id = ?))'
  ).get(req.user.id, productId || null, comboId || null)

  if (existing) {
    const newQty = existing.quantity + qty
    const subtotal = unitPrice * newQty
    const updated = db.prepare('UPDATE cart_items SET quantity = ?, subtotal = ?, unit_price = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(newQty, subtotal, unitPrice, existing.id)
    if (updated.changes === 0) {
      return res.status(500).json({ message: 'No se pudo actualizar el carrito.' })
    }
    const item = db.prepare('SELECT * FROM cart_items WHERE id = ?').get(existing.id)
    return res.status(200).json({ message: 'Carrito actualizado.', item })
  }

  const subtotal = unitPrice * qty
  const result = db.prepare('INSERT INTO cart_items (user_id, product_id, combo_id, nombre, unit_price, quantity, subtotal) VALUES (?, ?, ?, ?, ?, ?, ?)').run(
    req.user.id,
    productId || null,
    comboId || null,
    itemName,
    unitPrice,
    qty,
    subtotal,
  )

  const item = db.prepare('SELECT * FROM cart_items WHERE id = ?').get(result.lastInsertRowid)
  return res.status(201).json({ message: 'Producto agregado al carrito.', item })
})

app.patch('/api/cart/items/:id', authRequired, (req, res) => {
  const { quantity } = req.body || {}
  const id = Number(req.params.id)
  const item = db.prepare('SELECT * FROM cart_items WHERE id = ? AND user_id = ?').get(id, req.user.id)

  if (!item) {
    return res.status(404).json({ message: 'Artículo no encontrado en tu carrito.' })
  }

  const nextQty = Number(quantity)
  if (!Number.isInteger(nextQty) || nextQty < 0) {
    return res.status(400).json({ message: 'Cantidad inválida.' })
  }

  if (nextQty === 0) {
    db.prepare('DELETE FROM cart_items WHERE id = ? AND user_id = ?').run(id, req.user.id)
    return res.json({ message: 'Artículo eliminado del carrito.' })
  }

  const subtotal = Number(item.unit_price) * nextQty
  db.prepare('UPDATE cart_items SET quantity = ?, subtotal = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?').run(nextQty, subtotal, id, req.user.id)
  const updated = db.prepare('SELECT * FROM cart_items WHERE id = ?').get(id)
  res.json({ message: 'Cantidad actualizada.', item: updated })
})

app.delete('/api/cart/items/:id', authRequired, (req, res) => {
  const id = Number(req.params.id)
  const result = db.prepare('DELETE FROM cart_items WHERE id = ? AND user_id = ?').run(id, req.user.id)
  if (result.changes === 0) {
    return res.status(404).json({ message: 'Artículo no encontrado.' })
  }
  res.json({ message: 'Artículo eliminado.' })
})

app.delete('/api/cart', authRequired, (req, res) => {
  db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(req.user.id)
  res.json({ message: 'Carrito vaciado.' })
})

app.post('/api/upload/comprobante', authRequired, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Debe adjuntar un archivo.' })
  }

  const url = `/uploads/${req.file.filename}`
  const result = db.prepare('INSERT INTO uploads (user_id, original_name, storage_name, mime_type, url) VALUES (?, ?, ?, ?, ?)').run(
    req.user.id,
    req.file.originalname,
    req.file.filename,
    req.file.mimetype,
    url,
  )

  res.status(201).json({ id: result.lastInsertRowid, url, original_name: req.file.originalname })
})

app.post('/api/orders', authRequired, (req, res) => {
  const {
    nombre,
    apellido,
    cedula,
    telefono,
    etapaMz,
    correo,
    formaPago,
    sugerencia,
    comprobantePath,
  } = req.body || {}

  if (!nombre || !apellido || !cedula || !telefono || !etapaMz || !correo || !formaPago) {
    return res.status(400).json({ message: 'Faltan datos obligatorios para confirmar el pedido.' })
  }

  const userCart = db.prepare('SELECT * FROM cart_items WHERE user_id = ? ORDER BY id ASC').all(req.user.id)
  if (!userCart.length) {
    return res.status(400).json({ message: 'Tu carrito está vacío.' })
  }

  const total = userCart.reduce((sum, item) => sum + Number(item.subtotal || 0), 0)
  const numeroPedido = `#${String(Date.now()).slice(-6)}`

  const existing = db.prepare('SELECT id FROM orders WHERE numero_pedido = ?').get(numeroPedido)
  if (existing) {
    return res.status(409).json({ message: 'Número de pedido duplicado, intenta otra vez.' })
  }

  const orderInsert = db.prepare(`
    INSERT INTO orders (
      user_id, numero_pedido, nombre, apellido, cedula, telefono,
      etapa_mz, correo, forma_pago, comprobante_path, sugerencia, total, estado
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pendiente')
  `)

  const orderResult = orderInsert.run(
    req.user.id,
    numeroPedido,
    String(nombre).trim(),
    String(apellido).trim(),
    String(cedula).trim(),
    String(telefono).trim(),
    String(etapaMz).trim(),
    String(correo).trim(),
    String(formaPago).trim(),
    comprobantePath || null,
    sugerencia ? String(sugerencia).trim() : null,
    Number(total.toFixed(2)),
  )

  const orderId = orderResult.lastInsertRowid
  const insertItem = db.prepare('INSERT INTO order_items (order_id, product_id, combo_id, nombre, quantity, unit_price, subtotal) VALUES (?, ?, ?, ?, ?, ?, ?)')

  for (const item of userCart) {
    insertItem.run(orderId, item.product_id, item.combo_id, item.nombre, item.quantity, item.unit_price, item.subtotal)
  }

  db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(req.user.id)

  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId)
  const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId)

  return res.status(201).json({
    message: 'Pedido creado correctamente.',
    order: { ...order, items },
  })
})

app.get('/api/orders', authRequired, (req, res) => {
  const orders = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id)
  const mapped = orders.map((order) => ({
    ...order,
    items: db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id),
  }))
  res.json({ orders: mapped })
})

app.get('/api/admin/orders', authRequired, requireAdmin, (req, res) => {
  const orders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all()
  const mapped = orders.map((order) => ({
    ...order,
    cliente: `${order.nombre} ${order.apellido}`,
    items: db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id),
  }))
  res.json({ orders: mapped })
})

app.patch('/api/admin/orders/:id/status', authRequired, requireAdmin, (req, res) => {
  const { status } = req.body || {}
  const allowed = ['Pendiente', 'En preparación', 'Listo', 'Entregado', 'Cancelado']

  if (!allowed.includes(status)) {
    return res.status(400).json({ message: 'Estado no válido.' })
  }

  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(Number(req.params.id))
  if (!order) {
    return res.status(404).json({ message: 'Pedido no encontrado.' })
  }

  db.prepare('UPDATE orders SET estado = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(status, Number(req.params.id))
  const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(Number(req.params.id))
  res.json({ message: 'Estado actualizado.', order: updated })
})

app.listen(PORT, () => {
  console.log(`API Tío Cheto escuchando en http://localhost:${PORT}`)
})

export { app }
