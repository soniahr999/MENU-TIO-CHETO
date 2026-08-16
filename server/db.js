import fs from 'fs'
import path from 'path'
import Database from 'better-sqlite3'
import bcrypt from 'bcryptjs'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dataDir = path.join(__dirname, '..', 'data')
const dbPath = path.join(dataDir, 'tio_cheto.sqlite')

fs.mkdirSync(dataDir, { recursive: true })
const db = new Database(dbPath)
db.pragma('journal_mode = WAL')

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    apellido TEXT NOT NULL,
    cedula TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    is_admin INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    descripcion TEXT,
    image TEXT
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id INTEGER NOT NULL,
    nombre TEXT NOT NULL,
    descripcion TEXT,
    precio REAL NOT NULL,
    image TEXT,
    activo INTEGER NOT NULL DEFAULT 1,
    FOREIGN KEY (category_id) REFERENCES categories(id)
  );

  CREATE TABLE IF NOT EXISTS combos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL UNIQUE,
    descripcion TEXT,
    precio REAL NOT NULL,
    image TEXT,
    activo INTEGER NOT NULL DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS cart_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    product_id INTEGER,
    combo_id INTEGER,
    nombre TEXT NOT NULL,
    unit_price REAL NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    subtotal REAL NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (combo_id) REFERENCES combos(id)
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    numero_pedido TEXT NOT NULL UNIQUE,
    nombre TEXT NOT NULL,
    apellido TEXT NOT NULL,
    cedula TEXT NOT NULL,
    telefono TEXT NOT NULL,
    etapa_mz TEXT NOT NULL,
    correo TEXT NOT NULL,
    forma_pago TEXT NOT NULL,
    comprobante_path TEXT,
    sugerencia TEXT,
    total REAL NOT NULL DEFAULT 0,
    estado TEXT NOT NULL DEFAULT 'Pendiente',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER,
    combo_id INTEGER,
    nombre TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price REAL NOT NULL,
    subtotal REAL NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (combo_id) REFERENCES combos(id)
  );

  CREATE TABLE IF NOT EXISTS uploads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    original_name TEXT NOT NULL,
    storage_name TEXT NOT NULL,
    mime_type TEXT,
    url TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`)

const defaultCategories = [
  { nombre: 'Hamburguesas', slug: 'hamburguesas', descripcion: 'Sándwiches de burger y carne.', image: '/images/categorias/hamburguesas.jpg' },
  { nombre: 'Papas', slug: 'papas', descripcion: 'Papas para acompañar.', image: '/images/categorias/papas.jpg' },
  { nombre: 'Alitas', slug: 'alitas', descripcion: 'Alitas crocantes.', image: '/images/categorias/alitas.jpg' },
  { nombre: 'Tacos', slug: 'tacos', descripcion: 'Tacos tradicionales y mixtos.', image: '/images/categorias/tacos.jpg' },
  { nombre: 'Bandejitas', slug: 'bandejitas', descripcion: 'Bandejitas y porciones.', image: '/images/categorias/bandejitas.jpg' },
  { nombre: 'Bebidas', slug: 'bebidas', descripcion: 'Refrescos y bebidas frías.', image: '/images/categorias/bebidas.jpg' },
]

const categoryRows = db.prepare('SELECT COUNT(*) AS total FROM categories').get()
if (categoryRows.total === 0) {
  const insertCategory = db.prepare('INSERT INTO categories (nombre, slug, descripcion, image) VALUES (@nombre, @slug, @descripcion, @image)')
  for (const c of defaultCategories) insertCategory.run(c)
}

const products = [
  { category: 'Hamburguesas', nombre: 'Big Burger', descripcion: 'Hamburguesa gigante.', precio: 4.00, image: '/images/productos/big-burger.jpg' },
  { category: 'Hamburguesas', nombre: 'Alemana', descripcion: 'Hamburguesa alemana.', precio: 5.00, image: '/images/productos/alemana.jpg' },
  { category: 'Hamburguesas', nombre: 'Francesa', descripcion: 'Hamburguesa francesa.', precio: 5.00, image: '/images/productos/francesa.jpg' },
  { category: 'Hamburguesas', nombre: 'Tradicional', descripcion: 'Hamburguesa tradicional.', precio: 2.50, image: '/images/productos/tradicional.jpg' },
  { category: 'Papas', nombre: 'Salchipapa', descripcion: 'Papas salchipapa.', precio: 2.50, image: '/images/productos/salchipapa.jpg' },
  { category: 'Papas', nombre: 'Papas Full', descripcion: 'Papas full.', precio: 4.50, image: '/images/productos/papas-full.jpg' },
  { category: 'Papas', nombre: 'Papi Pollo Presa', descripcion: 'Papi pollo presa.', precio: 3.50, image: '/images/productos/papi-pollo-presa.jpg' },
  { category: 'Papas', nombre: 'Papi Pollo Pechuga', descripcion: 'Papi pollo pechuga.', precio: 4.00, image: '/images/productos/papi-pollo-pechuga.jpg' },
  { category: 'Papas', nombre: 'Porción', descripcion: 'Porción de papas.', precio: 2.00, image: '/images/productos/porcion.jpg' },
  { category: 'Alitas', nombre: 'Alitas', descripcion: 'Alitas a la parrilla.', precio: 6.00, image: '/images/productos/alitas.jpg' },
  { category: 'Tacos', nombre: 'Tradicional', descripcion: 'Taco tradicional.', precio: 3.50, image: '/images/productos/taco-tradicional.jpg' },
  { category: 'Tacos', nombre: 'Mixto', descripcion: 'Taco mixto.', precio: 4.50, image: '/images/productos/taco-mixto.jpg' },
  { category: 'Tacos', nombre: 'Full', descripcion: 'Taco full.', precio: 5.50, image: '/images/productos/taco-full.jpg' },
  { category: 'Bandejitas', nombre: 'Personal', descripcion: 'Bandejita personal.', precio: 4.00, image: '/images/productos/bandejita-personal.jpg' },
  { category: 'Bandejitas', nombre: 'Full', descripcion: 'Bandejita full.', precio: 5.50, image: '/images/productos/bandejita-full.jpg' },
  { category: 'Bebidas', nombre: 'Jugo de Jamaica', descripcion: 'Jugo de jamaica.', precio: 1.00, image: '/images/productos/jugo-jamaica.jpg' },
  { category: 'Bebidas', nombre: 'Cola', descripcion: 'Refresco cola.', precio: 0.50, image: '/images/productos/cola.jpg' },
  { category: 'Bebidas', nombre: 'Agua', descripcion: 'Agua fresca.', precio: 0.50, image: '/images/productos/agua.jpg' },
]

const productCount = db.prepare('SELECT COUNT(*) AS total FROM products').get()
if (productCount.total === 0) {
  const categoryMap = new Map(db.prepare('SELECT id, nombre FROM categories').all().map(row => [row.nombre, row.id]))
  const insertProduct = db.prepare('INSERT INTO products (category_id, nombre, descripcion, precio, image) VALUES (@category_id, @nombre, @descripcion, @precio, @image)')
  for (const product of products) {
    insertProduct.run({
      category_id: categoryMap.get(product.category),
      nombre: product.nombre,
      descripcion: product.descripcion,
      precio: product.precio,
      image: product.image,
    })
  }
}

const comboSeed = [
  { nombre: 'Big Duo', descripcion: '2 Big burgers + Bebidas + Papas Parrilleras', precio: 10.50, image: '/images/combos/big-duo.jpg' },
  { nombre: 'Entre Panas', descripcion: '3 Cheese burgers + Bebidas + Papas Parrilleras', precio: 11.00, image: '/images/combos/entre-panas.jpg' },
  { nombre: 'Familiar Burger\'s', descripcion: '4 Cheese burgers + Bebida + Papas Parrilleras', precio: 15.00, image: '/images/combos/familiar-burgers.jpg' },
  { nombre: 'Papi Pollo Familiar', descripcion: '5 Presas + Bebida Familiar + Papas Parrilleras', precio: 15.00, image: '/images/combos/papi-pollo-familiar.jpg' },
  { nombre: 'Papi Pollo Duo', descripcion: '2 Presas + Bebida + Papas Parrilleras', precio: 7.00, image: '/images/combos/papi-pollo-duo.jpg' },
  { nombre: 'Peque Cheto', descripcion: '1 Hamburguesa + Papas + Bebida', precio: 6.00, image: '/images/combos/peque-cheto.jpg' },
  { nombre: 'Tío Cheto', descripcion: '1 Doble Carne + Bebida + Papas Parrilleras', precio: 6.00, image: '/images/combos/tio-cheto.jpg' },
]

const comboCount = db.prepare('SELECT COUNT(*) AS total FROM combos').get()
if (comboCount.total === 0) {
  const insertCombo = db.prepare('INSERT INTO combos (nombre, descripcion, precio, image) VALUES (@nombre, @descripcion, @precio, @image)')
  for (const combo of comboSeed) insertCombo.run(combo)
}

const existingAdmin = db.prepare('SELECT id FROM users WHERE email = ?').get('admin@tiocheto.local')
if (!existingAdmin) {
  const adminHash = bcrypt.hashSync('admin123456', 10)
  db.prepare('INSERT INTO users (nombre, apellido, cedula, email, password_hash, is_admin) VALUES (?, ?, ?, ?, ?, 1)').run('Administrador', 'Tío Cheto', '0000000000', 'admin@tiocheto.local', adminHash)
}

export function getDb() {
  return db
}

export function getSeedCounts() {
  return {
    categories: db.prepare('SELECT COUNT(*) AS total FROM categories').get().total,
    products: db.prepare('SELECT COUNT(*) AS total FROM products').get().total,
    combos: db.prepare('SELECT COUNT(*) AS total FROM combos').get().total,
    users: db.prepare('SELECT COUNT(*) AS total FROM users').get().total,
  }
}
