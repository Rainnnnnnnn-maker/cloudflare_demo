import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono on Cloudflare!')
})

app.get('/api/hello', (c) => {
  return c.json({
    message: 'Hello World',
    success: true
  })
})

app.get('/api/users/:id', (c) => {
  const id = c.req.param('id')
  return c.json({
    id: id,
    name: `User ${id}`,
    role: 'member'
  })
})

export default app
