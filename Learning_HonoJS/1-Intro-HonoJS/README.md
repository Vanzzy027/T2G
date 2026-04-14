# Hono.js Project Documentation & Demo

## 🚀 Current Project Overview

This project demonstrates a basic Hono.js web server setup using pnpm as the package manager. The current implementation showcases the fundamental concepts of Hono.js with a Node.js runtime.

### 📁 Project Structure

```
1-Intro-HonoJS/
├── src/
│   └── index.ts          # Main server file (current implementation)
├── node_modules/         # Dependencies installed via pnpm
├── package.json          # Project configuration and scripts
├── pnpm-lock.yaml        # pnpm lockfile for reproducible installs
├── tsconfig.json         # TypeScript configuration
└── README.md             # This documentation
```

## 🔍 Code Analysis: Current Implementation

Let's break down your current `src/index.ts` file:

```typescript
import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.get('/hello',(c)=>{
  return c.text('Hello World 🚀')
})

serve({  fetch: app.fetch,  port: 3000}, (info) => {
  console.log(`Server is running on http://localhost:${info.port} 🚀`)
})
```

### 📝 Line-by-Line Explanation

#### **Imports (Lines 1-2)**

```typescript
import { serve } from '@hono/node-server'
import { Hono } from 'hono'
```

- `@hono/node-server`: Provides the `serve` function to run Hono apps on Node.js
- `hono`: The core Hono framework for building web applications

#### **App Initialization (Line 4)**

```typescript
const app = new Hono()
```

- Creates a new Hono application instance
- This `app` object will handle all HTTP requests and routing

#### **Route Definitions (Lines 6-12)**

```typescript
// Root route
app.get('/', (c) => {
  return c.text('Hello Hono!')
})

// Hello route  
app.get('/hello',(c)=>{
  return c.text('Hello World 🚀')
})
```

- **`app.get()`**: Defines GET route handlers
- **`c`**: Context object containing request/response utilities
- **`c.text()`**: Returns a plain text response
- **Route 1**: `/` responds with "Hello Hono!"
- **Route 2**: `/hello` responds with "Hello World 🚀"

#### **Server Startup (Lines 14-16)**

```typescript
serve({  fetch: app.fetch,  port: 3000}, (info) => {
  console.log(`Server is running on http://localhost:${info.port} 🚀`)
})
```

- **`serve()`**: Starts the HTTP server using Node.js adapter
- **`app.fetch`**: Hono's request handler function (Web API standard)
- **`port: 3000`**: Server listens on port 3000
- **Callback**: Logs server startup information when ready

## 🧪 Testing Your Current Implementation

### Quick Test Commands

```bash
# Start your server (in project directory)
pnpm dev

# Test in another terminal/browser:
curl http://localhost:3000/          # Returns: "Hello Hono!"
curl http://localhost:3000/hello     # Returns: "Hello World 🚀"

# Or visit in browser:
# http://localhost:3000/
# http://localhost:3000/hello
```

**Runtime Dependencies**

- **`hono: ^4.9.12`** - Core Hono framework (latest version)
- **`@hono/node-server: ^1.19.5`** - Node.js adapter for Hono

### **Development Dependencies**

- **`typescript: ^5.8.3`** - TypeScript compiler
- **`tsx: ^4.7.1`** - TypeScript execution engine (for dev server)
- **`@types/node: ^20.11.17`** - Node.js type definitions

### **Configuration**

- **`"type": "module"`** - Enables ES modules (modern JavaScript)
- **Development script**: `tsx watch src/index.ts` (auto-restart on changes)
- **Build script**: `tsc` (compile TypeScript to JavaScript)

## Prerequisites

Before getting started, make sure you have the following installed:

-**Node.js** (version 18 or later)

-**pnpm** (preferred package manager for this guide)

## Installing pnpm

If you don't have pnpm installed:

```bash

# Install pnpm globally

npm install-g pnpm


# Or using npm

curl-fsSLhttps://get.pnpm.io/install.sh|sh

```

# Quick Start

### 1. Create a New Hono.js Project

There are several ways to create a new Hono.js project:

### Using create-hono (Recommended)

```bash

# Create new project with pnpm

pnpm create hono@latest
 options to select
✔ Target directory ./
✔ Which template do you want to use? nodejs
✔ Directory not empty. Continue? Yes
✔ Do you want to install project dependencies? Yes
✔ Which package manager do you want to use? pnpm

```

## 2. Basic Project Structure

A typical Hono.js project structure:

```

1-intro-honojs/

├── src/

│   ├── index.ts          # Main application file

│   ├── routes/           # Route handlers

│   └── middleware/       # Custom middleware

├── .gitignore		  # files and folders to be ingored

├── package.json

├── tsconfig.json

└── README.md

```

## 3. Create Your First Hono App

Create `src/index.ts`:

```typescript

import{ Hono }from'hono'


const app = newHono()


// Basic route

app.get('/',(c)=>{

  returnc.text('Hello Hono!')

})


// JSON response

app.get('/api/hello',(c)=>{

  returnc.json({ message:'Hello from Hono API!' })

})


// Route with parameters

app.get('/users/:id',(c)=>{

  const id = c.req.param('id')

  returnc.json({ userId:id,message:`User ${id} profile` })

})


// POST route

app.post('/api/users',async(c)=>{

  const body = await c.req.json()

  returnc.json({ 

    message:'User created',

    data:body

  },201)

})


exportdefaultapp

```

## 4. TypeScript Configuration

Update `tsconfig.json`:

```json

{

  "compilerOptions":{

    "target":"ES2022",

    "module":"ESNext",

    "moduleResolution":"bundler",

    "strict":true,

    "esModuleInterop":true,

    "skipLibCheck":true,

    "forceConsistentCasingInFileNames":true,

    "outDir":"./dist",

    "rootDir":"./src",

    "declaration":true,

    "declarationMap":true,

    "sourceMap":true

  },

  "include":["src/**/*"],

  "exclude":["node_modules","dist"]

}

```

6. Run Your Application

```bash

# Start development server

pnpm run dev


# Or for production build

pnpm run build

pnpm run start

```

Your Hono app will be running at `http://localhost:3000`

## Advanced Features

## Middleware

Hono comes with built-in middleware and supports custom middleware:

```typescript

import{ Hono }from'hono'

import{ logger }from'hono/logger'

import{ cors }from'hono/cors'

import{ jwt }from'hono/jwt'


constapp=newHono()


// Built-in middleware

app.use('*',logger())

app.use('*',cors())


// Custom middleware

app.use('/api/*',async(c,next)=>{

  console.log(`${c.req.method}${c.req.url}`)

  awaitnext()

})


// JWT middleware for protected routes

app.use('/protected/*',jwt({secret:'your-secret-key' }))

```

### Routing Patterns

```typescript

// Route groups

const api = newHono().basePath('/api/v1')


api.get('/users',(c)=>c.json({users:[] }))

api.get('/users/:id',(c)=>c.json({user:c.req.param('id') }))


// Mount the API routes

app.route('/api/v1',api)


// Wildcards and optional parameters

app.get('/files/*',(c)=>{

  constfilePath=c.req.param('*')

  returnc.text(`File path: ${filePath}`)

})

```

### Validation with Zod

```bash

pnpm add zod

pnpm add @hono/zod-validator

```

```typescript

import{ z }from'zod'

import{ zValidator }from'@hono/zod-validator'


constuserSchema=z.object({

  name:z.string().min(1),

  email:z.string().email(),

  age:z.number().min(18)

})


app.post('/users',

  zValidator('json',userSchema),

  async(c)=>{

    constuser=c.req.valid('json')

    returnc.json({ message:'User created',user })

  }

)

```

## Best Practices

1.**Project Structure**: Organize routes in separate files

2.**Middleware**: Use built-in middleware when possible

3.**Type Safety**: Leverage TypeScript for better DX

4.**Error Handling**: Implement proper error middleware

5.**Validation**: Always validate incoming data

6.**Environment Variables**: Use proper environment configuration

#### Resources

- 📖 [Official Documentation](https://hono.dev/)
- 🎯 [Examples Repository](https://github.com/honojs/examples)
- 💬 [Discord Community](https://discord.gg/KMh2eNSdxV)
- 🐙 [GitHub Repository
  ](https://github.com/honojs/hono)

## 🎯 Your Next Steps

### Immediate Actions You Can Take:

1. **Test Current Implementation**

   ```bash
   # Run your server
   pnpm dev

   # Test the endpoints
   curl http://localhost:3000/
   curl http://localhost:3000/hello
   ```
2. **Extend with Examples**

   - Copy code from `examples.ts` to enhance your `src/index.ts`
3. **Add More Features**

   ```typescript
   // Add to your src/index.ts
   app.get('/api/time', (c) => {
     return c.json({ 
       time: new Date().toISOString(),
       message: 'Current server time' 
     })
   })
   ```

## 🎯 **What to Learn Next?**

After your basic Hono.js setup, follow this progression:

### **Immediate Next Steps**

1. **Modular Architecture** → Refactor to organized file structure
2. **Input Validation** → Add Zod schemas for request validation
3. **Error Handling** → Implement consistent error responses
4. **Environment Config** → Proper configuration management

### **Medium Term** 

1. **Database Integration** → PostgreSQL with Drizzle ORM or MSSQL
2. **Authentication** → JWT tokens and user management
3. **RESTful APIs** → Complete CRUD operations
4. **Security** → Rate limiting, CORS, input sanitization

### **Advanced** 

1. **Testing** → Unit and integration tests
2. **Performance** → Caching and optimization
3. **Monitoring** → Logging and health checks
4. **Deployment** → Production-ready deployment

### 🚀 Development Workflow

```bash
# 1. Start development server
pnpm dev

# 2. Edit src/index.ts (server auto-restarts)

# 3. Test your changes
curl http://localhost:3000/your-new-endpoint

# 4. Build for production
pnpm build

# 5. Run production build
pnpm start
```

## 📋 Current Project Status

✅ **Completed:**

- Basic Hono.js server setup
- Two working endpoints (`/` and `/hello`)
- TypeScript configuration
- Development environment with auto-restart
- pnpm package management

🎯 **Ready to Add:**

- JSON API endpoints
- Route parameters
- POST/PUT/DELETE methods
- Error handling
- Middleware (logging, CORS)
- Input validation
