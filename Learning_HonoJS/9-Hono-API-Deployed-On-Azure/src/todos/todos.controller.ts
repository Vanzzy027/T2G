import type { Context } from "hono"
import * as todoService from "../todos/todos.service.js"
// import { sendNotificationEmail } from "../mailer/mailer.ts"


//get all todo 
export const getAllTodos = async (c: Context) => {

  try {    
   const todos = await todoService.getAllTodosService()
    // console.log("Todos data:", results)
    if (todos === null) {
      return c.json({ message: "No todos found" })
    }
    return c.json(todos)

  } catch (error) {
    console.log("Failed to fetch todos:", error)
    return c.json({ error: 'Failed to fetch users' }, 500);
  }

}

//Get on Todo /todos/:id - Get a specific todo using Id
export const getTodoById = async (c: Context) => {
  const todo_id = parseInt(c.req.param("todo_id"))

  try {
    const todo = await todoService.getTodoByIdService(todo_id)
    if (todo === null ) {
      return c.json({ error: "No Todo found" }, 404)
    }
    return c.json(todo)

  } catch (error) {
    console.log('Error fetching todo;', error)
    return c.json({ error: "Error fetching todo" }, 500)
  }
}

//POST /todos - Create a new Todo
export const createTodo = async (c: Context) => {
  
  const { todo_name, description, due_date, user_id } = await c.req.json()
  try {
    const newTodo = await todoService.createTodoService(todo_name, description, due_date, user_id )
    if (newTodo === "Failed create todo try again") {
      return c.json({ error: 'Todo not created try again later' }, 404)
    }
    // const emailRes = sendNotificationEmail()
    return c.json({ message: newTodo}, 201)

  } catch (error) {
    console.log("Error creating todo:", error)
    return c.json({ error: "Failed to create todo" }, 500)
  }
}

//PUT /todos/:id - Update a specific Todo
export const updateTodo = async (c: Context) => {
  const todo_id = parseInt(c.req.param("todo_id"))
  const { todo_name, description, due_date, user_id } = await c.req.json()
  try {
    
    //check todo exist
    const ifTodoExist = await todoService.getTodoByIdService(todo_id)
    if (ifTodoExist === null ) {
      return c.json({ error: "Todo not found" }, 404)
    }

    // update todo
    const updatedTodo = await todoService.updateTodoService(todo_id,todo_name, description, due_date, user_id)
    if(updatedTodo === "Failed to update todo try again" ){
      return c.json({error:"Failed to updated"},404)
    }

    return c.json({message:updatedTodo},200)

  } catch (error) {
    console.error('Error updating todo:', error);
    return c.json({ error: 'Failed to update todo' }, 500);
  }
}

//DELETE /todos/:id - Delete a specific Todo
export const deletedTodo = async(c: Context) => {
  const todo_id = parseInt(c.req.param("todo_id"))
 

  try {
    //check todo exist
    const ifTodoExist = await todoService.getTodoByIdService(todo_id)
    if (ifTodoExist === null) {
      return c.json({ error: "Todo not found" }, 404)
    }

    //delete todo
    const deletedTodo = await todoService.deleteTodoByIdService(todo_id)

    if (deletedTodo === "Failed to delete" ){
      return c.json({error:deletedTodo},404)
    }

    return c.json({message:"Todo Deleted successfully 🎊"},200)
    
  } catch (error) {
    console.error('Error deleting todo:', error);
        return c.json({ error: 'Failed to delete todo' }, 500);
  }  
} 