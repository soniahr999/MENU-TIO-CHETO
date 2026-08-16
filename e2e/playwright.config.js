const { defineConfig } = require('@playwright/test')

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60*1000,
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:5173',
    headless: true,
  }
})
