# Hono Middlewares

# What is Middleware in APIs?

Middleware is software that sits between different parts of an application, acting as a bridge or intermediary layer. In the context of web APIs, middleware functions are executed during the request-response cycle, allowing you to run code before and after your route handlers.

Think of middleware as a chain of functions that process HTTP requests in sequence. Each middleware function can:

- Execute code before the request reaches the route handler
- Modify the request or response objects
- End the request-response cycle
- Call the next middleware function in the stack

## Middleware Flow Diagram

```
Client Request
     ↓
┌─────────────────┐
│   Middleware 1  │ ← Logger (logs incoming request)
│   (Logger)      │
└─────────────────┘
     ↓
┌─────────────────┐
│   Middleware 2  │ ← Prometheus (metrics collection)
│  (Prometheus)   │
└─────────────────┘
     ↓
┌─────────────────┐
│   Middleware 3  │ ← Rate Limiter (checks request limits)
│ (Rate Limiter)  │
└─────────────────┘
     ↓
┌─────────────────┐
│  Route Handler  │ ← Your actual API endpoint logic
│ (API Endpoint)  │
└─────────────────┘
     ↓
┌─────────────────┐
│   Middleware 3  │ ← Rate Limiter (updates counters)
│ (Rate Limiter)  │
└─────────────────┘
     ↓
┌─────────────────┐
│   Middleware 2  │ ← Prometheus (records response metrics)
│  (Prometheus)   │
└─────────────────┘
     ↓
┌─────────────────┐
│   Middleware 1  │ ← Logger (logs outgoing response)
│   (Logger)      │
└─────────────────┘
     ↓
Client Response
```

## Common Use Cases for Middleware

1. **Authentication & Authorization** - Verify user credentials and permissions
2. **Logging** - Track request/response details for debugging and monitoring
3. **Rate Limiting** - Prevent abuse by limiting request frequency
4. **CORS** - Handle Cross-Origin Resource Sharing
5. **Input Validation** - Validate and sanitize incoming data
6. **Error Handling** - Centralized error processing
7. **Metrics Collection** - Gather performance and usage statistics
8. **Caching** - Store and retrieve cached responses
9. **Request Parsing** - Parse JSON, form data, etc.
10. **Security Headers** - Add security-related HTTP headers

## Benefits of Using Middleware

- **Modularity**: Separate concerns into reusable components
- **Reusability**: Apply the same logic across multiple routes
- **Maintainability**: Centralized logic is easier to update
- **Flexibility**: Easy to add, remove, or reorder functionality
- **Performance**: Optimize common operations once

## Middleware in This Project

This Hono.js API demonstrates three essential middleware types:

### 1: Logger Middleware

**Import**

```
import { Hono } from 'hono'
import { logger } from 'hono/logger'
```

**Usage**

```
const app = new Hono()

app.use(logger())
app.get('/', (c) => c.text('Hello Hono!'))
```

**Logging Details**

The Logger Middleware logs the following details for each request:

* **Incoming Request** : Logs the HTTP method, request path, and incoming request.
* **Outgoing Response** : Logs the HTTP method, request path, response status code, and request/response times.
* **Status Code Coloring** : Response status codes are color-coded for better visibility and quick identification of status categories. Different status code categories are represented by different colors.
* **Elapsed Time** : The time taken for the request/response cycle is logged in a human-readable format, either in milliseconds (ms) or seconds (s).

By using the Logger Middleware, you can easily monitor the flow of requests and responses in your Hono application and quickly identify any issues or performance bottlenecks.

### 2: Prometheus Middlemare

This middleware adds basic [RED metrics](https://www.weave.works/blog/the-red-method-key-metrics-for-microservices-architecture/) to your Hono application, and exposes them on the `/metrics` endpoint for Prometheus to scrape.

Installation

This package depends on `prom-client`, so you need to install that as well:

```shell
npm install -S @hono/prometheus prom-client
# or
yarn add @hono/prometheus prom-client
```

Usage

```ts
import { prometheus } from '@hono/prometheus'
import { Hono } from 'hono'

const app = new Hono()

const { printMetrics, registerMetrics } = prometheus()

app.use('*', registerMetrics)
app.get('/metrics', printMetrics)
app.get('/', (c) => c.text('foo'))

export default app
```

Making a GET request to `/metrics` returns the string representation of the metrics.

### 3: Rate Limiter Middleware

Rate limiting is a crucial middleware for protecting your API from abuse and ensuring fair usage among clients. It controls the number of requests a client can make within a specific time window.

**Installation**

```shell
npm install hono-rate-limiter
# or
yarn add hono-rate-limiter
```

**Usage**

```ts
import { rateLimiter } from "hono-rate-limiter";

export const limiter = rateLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour window
  limit: 10, // Limit each IP to 10 requests per hour
  standardHeaders: "draft-6", // Include rate limit info in response headers
  keyGenerator: () => "<unique_key>", // Custom client identification
});

// Apply to all routes
app.use(limiter);
```

**Features**

- **IP-based Limiting**: Automatically tracks requests per IP address
- **Configurable Windows**: Set custom time windows (minutes, hours, days)
- **Flexible Limits**: Different limits for different endpoints
- **Standard Headers**: Includes `RateLimit-*` headers in responses
- **Custom Key Generation**: Use custom logic to identify clients
- **Multiple Storage Options**: Memory, Redis, or custom stores

## Complete Implementation Example

Here's how all three middleware work together in this project:

```ts
import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { logger } from 'hono/logger'
import { prometheus } from '@hono/prometheus';
import { limiter } from './middleware/rateLimiter.ts';

const app = new Hono();

// 1. Prometheus metrics middleware (applied first)
const {printMetrics, registerMetrics} = prometheus()
app.use('*', registerMetrics);
app.get('/metrics', printMetrics);

// 2. Logger middleware (logs all requests)
app.use('*', logger());

// 3. Rate limiter middleware (protects from abuse)
app.use(limiter);

// Your API routes come after middleware
app.get('/api/todos', (c) => {
  // This endpoint is now protected by all three middleware
  return c.json({ todos: [] });
});
```

## Request Flow Example

When a client makes a request to `/api/todos`, here's what happens:

1. **Prometheus Middleware**: Starts tracking the request metrics
2. **Logger Middleware**: Logs the incoming request details
3. **Rate Limiter**: Checks if the client has exceeded their rate limit
4. **Route Handler**: Processes the actual business logic
5. **Rate Limiter**: Updates the request count for the client
6. **Logger Middleware**: Logs the response details
7. **Prometheus Middleware**: Records the final metrics

If the rate limit is exceeded at step 3, the request is rejected with a 429 status code, and the subsequent steps are skipped.

## Monitoring Your API

With these middleware in place, you can:

- **View Logs**: Monitor request/response patterns in your console
- **Check Metrics**: Visit `/metrics` to see Prometheus metrics
- **Rate Limit Status**: Response headers show remaining requests
- **Performance Insights**: Track response times and error rates

This combination provides a robust foundation for production-ready APIs with proper logging, monitoring, and protection against abuse.
