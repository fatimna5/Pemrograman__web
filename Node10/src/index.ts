
import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { registerSchema } from './validators/auth.validator'

const app = new Hono()

// Route halaman utama
app.get('/', (c) => {
  return c.json({
    success: true,
    message: 'API Node10 berhasil dijalankan!',
  })
})

// Route registrasi
app.post(
  '/api/auth/register',
  zValidator('json', registerSchema, (result, c) => {
    if (!result.success) {
      return c.json({
        success: false,
        message: 'Validasi gagal',
        errors: result.error.issues,
      }, 400)
    }
  }),
  (c) => {
    const data = c.req.valid('json')

    return c.json({
      success: true,
      message: 'Registrasi berhasil',
      data,
    }, 201)
  }
)

export default app
