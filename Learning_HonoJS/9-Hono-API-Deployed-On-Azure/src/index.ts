import { serve } from '@hono/node-server'
import { Hono, type Context } from 'hono'
import userRoutes from './users/user.routes.js';
import todoRoutes from './todos/todos.routes.js';
import initDatabaseConnection from './db/config.js';
import { logger } from 'hono/logger'
import { prometheus } from '@hono/prometheus';
import { limiter } from './middleware/rateLimiter.js';
import authRoutes from './Auth/auth.route.js';

const { printMetrics, registerMetrics } = prometheus()

const app = new Hono()


//Middleware

//Logger middleware
app.use(logger())

//prometheus middleware
app.use('*', registerMetrics) //prometheus to monitor metrics
app.get('/metrics', printMetrics) // expose metrics

//limiter middleware
app.use(limiter)



// Root endpoint
app.get('/', (c) => {
  return c.json({
    message: 'Hono.js API Server',
    documentation: 'Visit /api/<resoursename> for available endpoints',
    status: 'running'
  });
});

//404 handler
app.notFound((c: Context) => {
  return c.json({
    success: false,
    message: 'Route not found',
    path: c.req.path
  }, 404)
})

/// /api documentation
app.get('api', (c) => {
  return c.json({
    message: 'Welcome to the Hono.js API',
    routes: {
      todos: {
        getAll: '/api/todos [GET]',
        getById: '/api/todos/:todo_id [GET]',
        create: '/api/todos [POST]',
        update: '/api/todos/:todo_id [PUT]',
        delete: '/api/todos/:todo_id [DELETE]'
      },
      users: {
        getAll: '/api/users [GET]',
        getById: '/api/users/:user_id [GET]',
        create: '/api/users [POST]',
        update: '/api/users/:user_id [PUT]',
        delete: '/api/users/:user_id [DELETE]'
      }
    }
  })
})

//Mount API Routes
// User and Todos 

// users and todos route 
app.route('api/', userRoutes)
app.route('api/', todoRoutes)
app.route('api/', authRoutes)

const port = Number(process.env.PORT) || 3000;
// Initailize DB Connection and Start the server
initDatabaseConnection()
  .then(() => {
    //Start the server only after the db connection is established
    serve({
      fetch: app.fetch,
      port
    }, (info) => {
      console.log(`🚀 Server is running on http://localhost:${info.port}`);
    })
  }).catch((error) => {
    console.error('Failed to initialize database connection:', error);
  })

