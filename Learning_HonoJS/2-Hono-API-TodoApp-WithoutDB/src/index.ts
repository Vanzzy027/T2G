import { serve } from '@hono/node-server'
import { Hono, type Context } from 'hono'

const app = new Hono()


// Simple todos array (in real app, use a database)
let todos = [
  { todo_id: 1, text: 'Learn Hono.js', completed: false },
  { todo_id: 2, text: 'Build an API', completed: false }
]

//Users in Array
let users = [
  { user_id: 1, first_name: 'John', last_name: 'Doe', email: 'john@example.com' },
  { user_id: 2, first_name: 'Jane', last_name: 'Smith', email: 'jane@example.com' }
]

let nextId = 3

// return text format
app.get('/', (c:Context) => {
  return c.text('Hello Hono!')
})

//return a json format
app.get('/json', (c:Context) => {
  return c.json({message:'Hello from Hono Server 🚀'})
})

// ===== CRUD OPERATION TODO ======//
// GET,POST,PUT/PATCH and DELETE http method

//Get /todos - Get all Todos
app.get('api/todos',(c)=>{
  return c.json(todos)
})

//Get on Todo /todos/:id - Get a specific todo using Id
app.get('/api/todos/:id',(c)=>{
  const todoId = parseInt(c.req.param("id"))
  const todo = todos.find(t=>t.todo_id === todoId)

  if(!todo){
    return c.json({error:"Todo not found"})
  }
  return c.json(todo)
})

//POST /todos - Create a new Todo
app.post('/api/todos', async (c)=>{
  const {text} = await c.req.json()
  const newTodo = {todo_id:nextId++, text:text, completed:false}
  todos.push(newTodo)
  return c.json(newTodo,201)
})

//PUT /todos/:id - Update a specific Todo
app.put('/api/todos/:id', async (c)=>{
  const todoId = parseInt(c.req.param("id"))
  const {text, completed} = await c.req.json()
  const todoIndex = todos.findIndex(t=>t.todo_id === todoId)

  if(todoIndex === -1){
    return c.json({error:"Todo not found"})
  }

  todos[todoIndex] = {...todos[todoIndex], text, completed}
  return c.json(todos[todoIndex])
})

//DELETE /todos/:id - Delete a specific Todo
app.delete('/api/todos/:id',(c)=>{
  const todoId = parseInt(c.req.param("id"))
  const todoIndex = todos.findIndex(t=>t.todo_id === todoId)

  if(todoIndex === -1){
    return c.json({error:"Todo not found"})
  }

  const deletedTodo = todos.splice(todoIndex,1)
  return c.json(deletedTodo[0])
})


// ===== CRUD OPERATION USER ======//
// GET,POST,PUT/PATCH and DELETE http method

//Get /users - Get all Users
app.get('api/users',(c)=>{
  return c.json(users)
})

//Get on User /users/:id - Get a specific user using Id
app.get('/api/users/:id',(c)=>{
  const userId = parseInt(c.req.param("id"))
  const user = users.find(u=>u.user_id === userId)

  if(!user){
    return c.json({error:"User not found"})
  }
  return c.json(user)
})

//POST /users - Create a new User
app.post('/api/users', async (c)=>{
  const {first_name, last_name, email} = await c.req.json()
  const newUser = {user_id:nextId++, first_name, last_name, email}
  users.push(newUser)
  return c.json(newUser,201)
})

//PUT /users/:id - Update a specific User
app.put('/api/users/:id', async (c)=>{
  const userId = parseInt(c.req.param("id"))
  const {first_name, last_name, email} = await c.req.json()
  const userIndex = users.findIndex(u=>u.user_id === userId)

  if(userIndex === -1){
    return c.json({error:"User not found"})
  }

  users[userIndex] = {...users[userIndex], first_name, last_name, email}
  return c.json(users[userIndex])
})

//DELETE /users/:id - Delete a specific User
app.delete('/api/users/:id',(c)=>{
  const userId = parseInt(c.req.param("id"))
  const userIndex = users.findIndex(u=>u.user_id === userId)

  if(userIndex === -1){
    return c.json({error:"User not found"})
  }

  const deletedUser = users.splice(userIndex,1)
  return c.json(deletedUser[0])
})

// Start the server
serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
