import { type Context } from "hono"


// In-memory todo list for demonstration purposes
const todos = [
    { todo_id: 1, title: 'Todo 1', completed: false },
    { todo_id: 2, title: 'Todo 2', completed: true }
]
let nextId = 3

// Get all todos
export const getAllTodos = (c: Context) => {
    return c.json(todos)
}

// Get todo by ID
export const getTodoById = (c: Context) => {
    const todo_id = Number(c.req.param('todo_id'))
    const todo = todos.find(t => t.todo_id === todo_id)
    if (!todo) {
        return c.json({ error: 'Todo not found' }, 404)
    }
    return c.json(todo)
}

// Create a new todo
export const createTodo = async (c: Context) => {
    const body = await c.req.json()
    const newTodo = {
        todo_id: nextId++,
        title: body.title,
        completed: false
    }
    todos.push(newTodo)
    return c.json(newTodo, 201)
}

// Update a todo by ID
export const updateTodo = async (c: Context) => {
    const todo_id = Number(c.req.param('todo_id'))
    const todo = todos.find(t => t.todo_id === todo_id)
    if (!todo) {
        return c.json({ error: 'Todo not found' }, 404)
    }
    const body = await c.req.json()
    todo.title = body.title
    todo.completed = body.completed
    return c.json(todo)
}


// Delete a todo by ID
export const deleteTodo = (c: Context) => {
    const todo_id = Number(c.req.param('todo_id'))
    const index = todos.findIndex(t => t.todo_id === todo_id)
    if (index === -1) {
        return c.json({ error: 'Todo not found' }, 404)
    }
    todos.splice(index, 1)
    return c.json({ message: 'Todo deleted' })
}
