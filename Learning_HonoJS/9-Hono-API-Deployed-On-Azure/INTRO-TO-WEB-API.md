# Building Your First Web API with Hono.js

Welcome to learning **Web APIs** with **Hono.js**!

**What you'll learn:**

- What is a Web API and why do we need it?
- How to build simple APIs with Hono.js
- How to handle different types of requests (GET, POST, etc.)
- How to test your API

**By the end:** You'll have built your own working API that can create, read, update, and delete data!

## What is an API?

**API** stands for **Application Programming Interface.**

Imagine you’re sitting in a restaurant.

**🍽️You (the customer)** are the **client application** — maybe a web app, a mobile app, or even another backend service.

**👨‍🍳The kitchen** represents the **server** — this is where the actual logic, data, and processes live (like a database or business logic).

**🙋‍♂️The waiter** is the **Web API (Application Programming Interface)** — the messenger between you (the client) and the kitchen (the server).

Here’s how it works step by step:

1. **You place an order (Request)**

- You tell the waiter what you want — for example, “I’d like a plate of Pilau😂.”
- Similarly, a client sends an **HTTP request** to the API, to get all todos

```http
GET /todos
```

**2. The waiter takes your order to the kitchen (Server)**

- The waiter doesn’t cook; he just **carries your request** to the right place.
- Likewise, the API **forwards your request** to the backend logic or database.

**3. The kitchen prepares the food (Processing)**

- The kitchen processes your order — maybe it fetches ingredients, cooks, and plates your meal.
- The server does the same — it runs your logic, fetches data, or updates records.

**4. The waiter delivers your meal (Response)**

- Once ready, the waiter brings your dish back to your table.
- Similarly, the API  **returns a response** , often in **JSON** format:

```json
[
  { "id": 1, "todo": "Finish project plan" },
  { "id": 2, "todo": "Update website" }
]

```

**5. The waiter also handles errors**

- If the kitchen runs out of ingredients (data not found) or burns the meal (server error), the waiter doesn’t panic — he politely tells you there’s a problem:
- With APIs, these can be:

```http
404 Not Found
500 Internal Server Error

```

An API (Application Programming Interface) is a way for different programs to talk to each other. For web development, a web API lets clients (like browsers or mobile apps) send requests to a server to get or change data.

Common API tasks:

- Get data (e.g., list of users)
- Create data (e.g., add a new user)
- Update data
- Delete data

![webapibasic](image/Readme/webapibasic.png)

APIs usually use HTTP and follow REST-style patterns.

## HTTP basics

Before we dive into building APIs, let’s understand the foundation they rely on —  **HTTP (HyperText Transfer Protocol)** .

Think of HTTP as the **language of the web** — it’s how a **client** (like your browser or Postman) talks to a **server** (like your express/hono app). Every time you visit a website or make an API call, a tiny conversation happens between the client and the server.

**HTTP Methods — What Action Are We Doing?**

- Methods: GET (read), POST (create), PUT/PATCH (update), DELETE (remove)
- Status codes: 200 (OK), 201 (Created), 400 (Bad Request), 404 (Not Found), 500 (Server Error)
- Headers: metadata attached to requests or responses (Content-Type, Authorization)

When building APIs, you'll create routes (URLs) that respond to these HTTP methods.

| Method                | Purpose              | Example                        |
| --------------------- | -------------------- | ------------------------------ |
| **GET**         | Retrieve data        | Get all users or a single todo |
| **POST**        | Create new data      | Add a new user or todo         |
| **PUT / PATCH** | Update existing data | Edit a user’s details         |
| **DELETE**      | Remove data          | Delete a todo                  |

Each method represents an **action** your API can perform on a resource.

**Example API Requests:**

```
GET /todos          → "Give me all my todos"
POST /todos         → "Create a new todo"
PUT /todos/1        → "Update todo #1"
DELETE /todos/1     → "Delete todo #1"
```



## Understanding REST APIs

REST API stands for **Representational State Transfer** API.

It is a type of API (Application Programming Interface) that allows communication between different systems over the internet. REST APIs work by sending requests and receiving responses, typically in JSON format, between the client and server

![restapi.png](image/Readme/restapi.png)

* A request is sent from the client to the server via a web URL, using one of the HTTP methods.
* The server then responds with the requested resource, which could be HTML, XML, Image, or JSON, with JSON being the most commonly used format for modern web services.
* These methods map to CRUD operations (Create, Read, Update, Delete) for managing resources on the web.

Read more about Rest API here: [REST API Introduction](https://www.geeksforgeeks.org/node-js/rest-api-introduction/)

### HTTP Status Codes — How Did It Go?

| Code                       | Meaning                               | When You Might See It          |
| -------------------------- | ------------------------------------- | ------------------------------ |
| **200 OK**           | ✅ Everything worked!                 | Successfully fetched data      |
| **201 Created**      | ✅ New resource created               | A new todo or user added       |
| **400 Bad Request**  | ❌Something’s wrong with the request | Missing required data          |
| **404 Not Found**    | ❌Can’t find what you asked for      | User or todo doesn’t exist    |
| **500 Server Error** | ❌Problem on the server side          | Code bug or DB issue           |
| 204 No Content             | ❌The request was successful          | No content to retun i.e delete |

### HTTP Headers — Extra Information

Headers carry additional details about each request or response — like attaching an envelope note.

Common ones include:

* `Content-Type`: tells the server what kind of data is being sent (e.g. JSON).
* `Authorization`: used to send authentication tokens (e.g. JWTs).

## What is Hono.js?

**Hono.js** is a simple, fast web framework for building APIs. It's like Express.js but:

- ✅ **Faster** and **lighter**
- ✅ **Better TypeScript** support
- ✅ **Works everywhere** (Node.js, Cloudflare Workers, Deno, Bun)
- ✅ **Easy to learn**

![expressnodejs](image/Readme/expressnodejs.png)

##### Simple Hono.js Example:

```ts
import { Hono } from 'hono'

const app = new Hono()

// GET request - get data
app.get('/hello', (c) => {
  return c.text('Hello World!')
})

// POST request - create data  
app.post('/users', (c) => {
  return c.json({ message: 'User created!' })
})});

```

## Basic Hono.js Concepts

### 1. The Context Object (c)

In Hono, `c` is your helper object that contains everything about the request and response:

```typescript
app.get('/users/:id', (c) => {
  const id = c.req.param('id')        // Get URL parameter
  const name = c.req.query('name')    // Get query parameter (?name=john)
  
  return c.json({ id, name })         // Send JSON response
})
```

### 2. Different Response Types

```typescript
// Send text
app.get('/text', (c) => {
  return c.text('Hello World')
})

// Send JSON (most common for APIs)
app.get('/json', (c) => {
  return c.json({ message: 'Hello', status: 'success' })
})

// Send with status code
app.get('/error', (c) => {
  return c.json({ error: 'Not found' }, 404)
})
```

### 3. Handling Request Data

```typescript
// Get data from URL parameters
app.get('/users/:id', (c) => {
  const userId = c.req.param('id')
  return c.json({ userId })
})

// Get data from request body (POST/PUT)
app.post('/users', async (c) => {
  const userData = await c.req.json()
  return c.json({ message: 'User created', data: userData })
})

// Get data from query parameters (?name=john&age=25)
app.get('/search', (c) => {
  const name = c.req.query('name')
  const age = c.req.query('age')
  return c.json({ name, age })
})
```

---

## Building Your First API - A Todo App

Let's build a simple Todo API step by step:

### Step 1: Basic Setup

```typescript
import { Hono } from 'hono'

const app = new Hono()

// Simple todos array (in real app, use a database)
let todos = [
  { id: 1, text: 'Learn Hono.js', completed: false },
  { id: 2, text: 'Build an API', completed: false }
]
let nextId = 3

export default app
```

### Step 2: GET All Todos

```typescript
// GET /todos - Get all todos
app.get('/todos', (c) => {
  return c.json(todos)
})
```

**Test it:**

```bash
curl http://localhost:3000/todos
```

### Step 3: GET Single Todo

```typescript
// GET /todos/:id - Get specific todo
app.get('/todos/:id', (c) => {
  const id = parseInt(c.req.param('id'))
  const todo = todos.find(t => t.id === id)
  
  if (!todo) {
    return c.json({ error: 'Todo not found' }, 404)
  }
  
  return c.json(todo)
})
```

**Test it:**

```bash
curl http://localhost:3000/todos/1
```

### Step 4: POST Create Todo

```typescript
// POST /todos - Create new todo
app.post('/todos', async (c) => {
  const { text } = await c.req.json()
  
  if (!text) {
    return c.json({ error: 'Text is required' }, 400)
  }
  
  const newTodo = {
    id: nextId++,
    text,
    completed: false
  }
  
  todos.push(newTodo)
  return c.json(newTodo, 201)
})
```

**Test it:**

```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"text":"New todo item"}'
```

### Step 5: PUT Update Todo

```typescript
// PUT /todos/:id - Update todo
app.put('/todos/:id', async (c) => {
  const id = parseInt(c.req.param('id'))
  const { text, completed } = await c.req.json()
  
  const todoIndex = todos.findIndex(t => t.id === id)
  if (todoIndex === -1) {
    return c.json({ error: 'Todo not found' }, 404)
  }
  
  todos[todoIndex] = { ...todos[todoIndex], text, completed }
  return c.json(todos[todoIndex])
})
```

### Step 6: DELETE Todo

```typescript
// DELETE /todos/:id - Delete todo
app.delete('/todos/:id', (c) => {
  const id = parseInt(c.req.param('id'))
  const todoIndex = todos.findIndex(t => t.id === id)
  
  if (todoIndex === -1) {
    return c.json({ error: 'Todo not found' }, 404)
  }
  
  const deletedTodo = todos.splice(todoIndex, 1)[0]
  return c.json({ message: 'Todo deleted', todo: deletedTodo })
})
```

---

## Testing Your API

### Using curl (Command Line)

```bash
# Get all todos
curl http://localhost:3000/todos

# Get specific todo
curl http://localhost:3000/todos/1

# Create new todo
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"text":"Learn API testing"}'

# Update todo
curl -X PUT http://localhost:3000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"text":"Learn Hono.js","completed":true}'

# Delete todo
curl -X DELETE http://localhost:3000/todos/1
```

### Using VS Code Extension

Install **Thunder Client** or **REST Client** extension in VS Code for a visual way to test APIs.

### Using Browser (for GET requests only)

Visit `http://localhost:3000/todos` in your browser to see all todos.

---

## Common Patterns in APIs

### 1. Error Handling

```typescript
app.get('/todos/:id', (c) => {
  const id = parseInt(c.req.param('id'))
  
  // Validate ID
  if (isNaN(id)) {
    return c.json({ error: 'Invalid ID format' }, 400)
  }
  
  const todo = todos.find(t => t.id === id)
  if (!todo) {
    return c.json({ error: 'Todo not found' }, 404)
  }
  
  return c.json(todo)
})
```

### 2. Input Validation

```typescript
app.post('/todos', async (c) => {
  const { text } = await c.req.json()
  
  // Validate input
  if (!text || text.trim().length === 0) {
    return c.json({ error: 'Text is required and cannot be empty' }, 400)
  }
  
  if (text.length > 100) {
    return c.json({ error: 'Text must be less than 100 characters' }, 400)
  }
  
  // Create todo...
})
```

### 3. Consistent Response Format

```typescript
// Success response
{
  "success": true,
  "data": { "id": 1, "text": "Learn Hono" },
  "message": "Todo created successfully"
}

// Error response
{
  "success": false,
  "error": "Todo not found",
  "message": "The requested todo does not exist"
}
```

---

## What's Next?

After mastering basic APIs with Hono.js, you can learn:

1. **Database Integration** - Connect to PostgreSQL, MySQL, or SQLite
2. **Authentication** - Add user login/signup with JWT tokens
3. **Validation** - Use Zod for automatic input validation
4. **Testing** - Write tests for your API endpoints
5. **Deployment** - Deploy to Azure, Render, or Cloudflare Workers

---

## Quick Reference

### Common Hono Methods

```typescript
app.get('/path', handler)      // Handle GET requests
app.post('/path', handler)     // Handle POST requests  
app.put('/path', handler)      // Handle PUT requests
app.delete('/path', handler)   // Handle DELETE requests

c.req.param('id')              // Get URL parameter
c.req.query('name')            // Get query parameter
c.req.json()                   // Get request body as JSON
c.text('Hello')                // Send text response
c.json({data: 'value'})        // Send JSON response
```

### HTTP Status Codes to Remember

- **200** - OK (success)
- **201** - Created (new resource)
- **400** - Bad Request (client error)
- **404** - Not Found
- **500** - Server Error
