import {Hono} from 'hono'
import * as todoController from './todos.controller.js'
import { adminRoleAuth, bothRoleAuth, userRoleAuth } from '../middleware/authMiddleware.js'

const todoRoutes = new Hono()



//Get /todos - Get all Todos
//protected by admin
todoRoutes.get('todos', todoController.getAllTodos)

//Get on Todo /todos/:id - Get a specific todo using Id
todoRoutes.get('todos/:todo_id',todoController.getTodoById)

//POST /todos - Create a new Todo
todoRoutes.post('todos', todoController.createTodo )

//PUT /todos/:id - Update a specific Todo
todoRoutes.put('todos/:todo_id', todoController.updateTodo)

//DELETE /todos/:id - Delete a specific Todo
todoRoutes.delete('todos/:todo_id', todoController.deletedTodo)

export default todoRoutes;


