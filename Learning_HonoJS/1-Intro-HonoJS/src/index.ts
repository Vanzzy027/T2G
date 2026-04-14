import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.get('/hello',(c)=>{
  return c.text('Hello World 🚀')
})

// JSON response example
app.get('/api/status', (c) => {
    return c.json({
        status: 'success',
        message: 'API is running',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    })
})

// 404 handler
app.notFound((c) => {
    return c.json({
        error: 'Not Found',
        message: 'The requested endpoint does not exist',
        path: c.req.url
    }, 404)
})

serve({  fetch: app.fetch,  port: 3000}, (info) => {
  console.log(`Server is running on http://localhost:${info.port} 🚀`)
})
