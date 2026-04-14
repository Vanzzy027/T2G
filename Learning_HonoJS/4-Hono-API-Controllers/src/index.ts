import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import todoRoutes from './todos/todo.routes.ts';
import userRoutes from './users/user.routes.ts';


const app = new Hono();


// Root endpoint
app.get('/', (c) => {
  return c.json({
    message: 'Hono.js API Server',
    documentation: 'Visit /api/<routes_name> for available endpoints',
    status: 'running'
  });
});


// 404 handler
app.notFound((c) => {
  return c.json({
    success: false,
    message: 'Route not found',
    path: c.req.path
  }, 404);
});

// Mount API routes
app.route("/api", todoRoutes);
app.route("/api", userRoutes);

const port = Number(process.env.PORT) || 3000;

serve({
  fetch: app.fetch,
  port
}, (info) => {
  console.log(`🚀 Server is running on http://localhost:${info.port}`);
})
