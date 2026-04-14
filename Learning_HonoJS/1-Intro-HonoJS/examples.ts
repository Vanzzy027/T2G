// Enhanced Examples for Your Hono.js Project
// Copy these examples to expand your src/index.ts

import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { logger } from 'hono/logger'
import { cors } from 'hono/cors'

const app = new Hono()

// ===========================================
// MIDDLEWARE EXAMPLES
// ===========================================

// Add logging middleware to see request details
app.use('*', logger())

// Add CORS support for cross-origin requests
app.use('*', cors({
    origin: ['http://localhost:3000', 'http://localhost:5173'],
    allowHeaders: ['Content-Type', 'Authorization'],
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE']
}))


// ===========================================
// BASIC ROUTES 
// ===========================================

app.get('/', (c) => {
    return c.text('Hello Hono!')
})

app.get('/hello', (c) => {
    return c.text('Hello World 🚀')
})

// ===========================================
// JSON API EXAMPLES
// ===========================================

// JSON response example
app.get('/api/status', (c) => {
    return c.json({
        status: 'success',
        message: 'API is running',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    })
})

// ===========================================
// ROUTE PARAMETERS
// ===========================================

// Path parameters
app.get('/users/:id', (c) => {
    const userId = c.req.param('id')
    return c.json({
        userId: userId,
        message: `Fetching user with ID: ${userId}`
    })
})

// Multiple parameters
app.get('/users/:userId/posts/:postId', (c) => {
    const userId = c.req.param('userId')
    const postId = c.req.param('postId')

    return c.json({
        userId,
        postId,
        message: `Post ${postId} from user ${userId}`
    })
})

// ===========================================
// QUERY PARAMETERS
// ===========================================

// Query string parameters
app.get('/search', (c) => {
    const query = c.req.query('q') || 'No query provided'
    const limit = c.req.query('limit') || '10'
    const page = c.req.query('page') || '1'

    return c.json({
        query,
        limit: parseInt(limit),
        page: parseInt(page),
        results: []
    })
})

// ===========================================
// POST REQUESTS WITH BODY
// ===========================================

// Handle JSON POST data
app.post('/api/users', async (c) => {
    try {
        const body = await c.req.json()

        // Simple validation
        if (!body.name || !body.email) {
            return c.json({
                error: 'Name and email are required'
            }, 400)
        }

        // Mock user creation
        const newUser = {
            id: Date.now(),
            name: body.name,
            email: body.email,
            createdAt: new Date().toISOString()
        }

        return c.json({
            message: 'User created successfully',
            user: newUser
        }, 201)

    } catch (error) {
        return c.json({
            error: 'Invalid JSON in request body'
        }, 400)
    }
})

// ===========================================
// DIFFERENT HTTP METHODS
// ===========================================

// PUT request example
app.put('/api/users/:id', async (c) => {
    const userId = c.req.param('id')
    const body = await c.req.json()

    return c.json({
        message: `Updated user ${userId}`,
        updatedData: body
    })
})

// DELETE request example
app.delete('/api/users/:id', (c) => {
    const userId = c.req.param('id')

    return c.json({
        message: `Deleted user ${userId}`
    })
})

// ===========================================
// ERROR HANDLING
// ===========================================

// Error handling example
app.get('/api/error', (c) => {
    throw new Error('This is a test error')
})

// Custom error handler
app.onError((err, c) => {
    console.error('Error occurred:', err.message)

    return c.json({
        error: 'Internal Server Error',
        message: err.message
    }, 500)
})

// ===========================================
// STATIC CONTENT & HTML
// ===========================================

// HTML response
app.get('/page', (c) => {
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>Hono Demo</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 40px; }
            .container { max-width: 600px; margin: 0 auto; }
            .endpoint { background: #f5f5f5; padding: 10px; margin: 10px 0; border-radius: 4px; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🔥 Hono.js Demo Server</h1>
            <p>Your Hono.js server is running successfully!</p>
            
            <h2>Available Endpoints:</h2>
            <div class="endpoint"><strong>GET /</strong> - Basic hello message</div>
            <div class="endpoint"><strong>GET /hello</strong> - Hello world message</div>
            <div class="endpoint"><strong>GET /api/status</strong> - API status JSON</div>
            <div class="endpoint"><strong>GET /users/:id</strong> - User by ID</div>
            <div class="endpoint"><strong>GET /search?q=term</strong> - Search with query</div>
            <div class="endpoint"><strong>POST /api/users</strong> - Create user</div>
            
            <h2>Test Commands:</h2>
            <pre>
# Test GET requests
curl http://localhost:3000/
curl http://localhost:3000/api/status
curl http://localhost:3000/users/123

# Test POST request
curl -X POST http://localhost:3000/api/users \\
  -H "Content-Type: application/json" \\
  -d '{"name":"John Doe","email":"john@example.com"}'
            </pre>
        </div>
    </body>
    </html>
  `

    return c.html(html)
})

// ===========================================
// ROUTE GROUPS & ORGANIZATION
// ===========================================

// Create a sub-application for API routes
const apiRoutes = new Hono()

apiRoutes.get('/health', (c) => {
    return c.json({ status: 'healthy' })
})

apiRoutes.get('/version', (c) => {
    return c.json({ version: '1.0.0', build: Date.now() })
})

// Mount the API routes with a base path
app.route('/api/v1', apiRoutes)

// ===========================================
// SERVER STARTUP
// ===========================================

serve({
    fetch: app.fetch,
    port: 3000
}, (info) => {
    console.log(`🚀 Server is running on http://localhost:${info.port}`)
    console.log(`📖 Visit http://localhost:${info.port}/page for documentation`)
    console.log(`🔧 API endpoints available at http://localhost:${info.port}/api/`)
})

export default app