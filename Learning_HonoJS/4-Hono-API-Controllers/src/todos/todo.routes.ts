import {type Context, Hono} from 'hono'
import { createTodo, deleteTodo, getAllTodos, getTodoById, updateTodo } from './todo.controller.ts'

const todoRoutes = new Hono()



// Get all todos
todoRoutes.get('/todos', getAllTodos)

// Get todo by ID
todoRoutes.get('/todos/:todo_id', getTodoById)

// Create a new todo
todoRoutes.post('/todos', createTodo)

// Update a todo
todoRoutes.put('/todos/:todo_id', updateTodo)

// Delete a todo
todoRoutes.delete('/todos/:todo_id', deleteTodo)

export default todoRoutes