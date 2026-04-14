import { Hono } from 'hono'
import * as todoControllers from './todo.controller.js'
import { adminRoleAuth } from 'src/middleware/bearAuth.js'
// import { createTodo, deleteTodo, getAllTodos, getTodoById, updateTodo } from './todo.controller.ts'

const todoRoutes = new Hono()



// Get all todos
todoRoutes.get('/todos', todoControllers.getAllTodos)

// Get all todos for one user
todoRoutes.get('/todos/user/:user_id', todoControllers.getAllTodosForOneUser)

// Get todo by ID
todoRoutes.get('/todos/:todo_id', todoControllers.getTodoById)

// Create a new todo
todoRoutes.post('/todos', todoControllers.createTodo)

// Update a todo
todoRoutes.put('/todos/:todo_id', todoControllers.updateTodo)

// Delete a todo
todoRoutes.delete('/todos/:todo_id', todoControllers.deleteTodo)

export default todoRoutes