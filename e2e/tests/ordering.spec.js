const { test, expect } = require('@playwright/test')

test('end-to-end ordering', async ({ page }) => {
  // Random email to avoid collisions
  const email = `testuser+${Date.now()}@example.com`
  const password = 'Test1234!'

  await page.goto('/')
  await page.click('text=Iniciar sesión')
  await page.click('text=Regístrate')
  await page.fill('input[placeholder="Nombre"]', 'E2E User')
  await page.fill('input[placeholder="Correo"]', email)
  await page.fill('input[placeholder="Contraseña"]', password)
  await page.click('text=Crear cuenta')

  // wait for redirect to home
  await page.waitForURL('/')

  // Add first combo/product to cart
  await page.click('text=Agregar')
  await page.click('text=TU CARRITO')

  // Go to checkout
  await page.click('text=Continuar')
  await page.waitForURL('/checkout')

  // Fill minimal checkout fields
  await page.fill('input[placeholder="Nombre"]', 'E2E User')
  await page.fill('input[placeholder="Número"]', '0999999999')
  await page.fill('input[placeholder="Cédula"]', '0102030405')
  await page.selectOption('select', 'Efectivo')
  await page.click('text=Confirmar y enviar pedido')

  // We expect some confirmation (depends on RPC). At least no crash.
  await expect(page.locator('text=Pedido creado')).toBeVisible({ timeout: 10000 })
})
