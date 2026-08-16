import request from 'supertest'
import { app } from './index.js'

describe('Tío Cheto API', () => {
  it('registra un usuario con cédula única', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        nombre: 'Ana',
        apellido: 'López',
        cedula: '0912345678',
        email: 'ana@example.com',
        password: 'Pass1234',
      })

    expect(res.status).toBe(201)
    expect(res.body.user).toMatchObject({
      nombre: 'Ana',
      apellido: 'López',
      cedula: '0912345678',
    })
    expect(res.body.token).toBeTruthy()
  })

  it('no permite duplicar la cédula', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        nombre: 'Ana',
        apellido: 'Otra',
        cedula: '0912345678',
        email: 'otra@example.com',
        password: 'Pass1234',
      })

    expect(res.status).toBe(409)
  })

  it('crea y consulta el carrito del usuario', async () => {
    const login = await request(app)
      .post('/api/auth/login')
      .send({ email: 'ana@example.com', password: 'Pass1234' })

    const token = login.body.token

    const add = await request(app)
      .post('/api/cart/items')
      .set('Authorization', `Bearer ${token}`)
      .send({ productId: 1, quantity: 2 })

    expect(add.status).toBe(201)
    expect(add.body.item.quantity).toBe(2)

    const list = await request(app)
      .get('/api/cart')
      .set('Authorization', `Bearer ${token}`)

    expect(list.status).toBe(200)
    expect(list.body.items.length).toBeGreaterThan(0)
    expect(list.body.total).toBeGreaterThan(0)
  })

  it('crea un pedido con snapshot de precios', async () => {
    const login = await request(app)
      .post('/api/auth/login')
      .send({ email: 'ana@example.com', password: 'Pass1234' })

    const token = login.body.token

    const checkout = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        nombre: 'Ana',
        apellido: 'López',
        cedula: '0912345678',
        telefono: '0999999999',
        etapaMz: 'Etapa 12',
        correo: 'ana@example.com',
        formaPago: 'Efectivo',
        sugerencia: 'Sin cebolla',
      })

    expect(checkout.status).toBe(201)
    expect(checkout.body.order).toMatchObject({
      nombre: 'Ana',
      apellido: 'López',
      cedula: '0912345678',
      estado: 'Pendiente',
    })
    expect(checkout.body.order.items.length).toBeGreaterThan(0)
  })
})
