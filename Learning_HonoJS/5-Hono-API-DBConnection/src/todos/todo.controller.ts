import { type Context } from "hono"
import { getDbPool } from "../db/dbconfig.ts"


// In-memory todo list for demonstration purposes
// const todos = [
//     { id: 1, title: 'Todo 1', completed: false },
//     { id: 2, title: 'Todo 2', completed: true }
// ]
// let nextId = 3


export const getAllTodos = async (c: Context) => {
    const db = getDbPool()
    const result = await db.request().query('SELECT * FROM Todos')
   if (result.recordset.length === 0) {
        return c.json({ message: 'No todos found' }, 404);
    }
    return c.json(result.recordset);
}

//get todo by todo_id
export const getTodoById = async (c: Context) => {
     const todo_id = parseInt(c.req.param('todo_id'))
    //  console.log("🚀 ~ getTodoById ~ todo_id:", todo_id)
    try {
        const db = getDbPool(); // Get existing connection
        const result = await db.request()
            .input('todo_id', todo_id)
            .query('SELECT * FROM Todos WHERE todo_id = @todo_id');
        // console.log("🚀 ~ getTodoById ~ result:", result)
        if (result.recordset.length === 0) {
            return c.json({ error: 'Todo not found' }, 404);
        }
        return c.json(result.recordset[0]);
    } catch (error) {
        console.error('Error fetching todo:', error);
        return c.json({ error: 'Failed to fetch todo' }, 500);
    }
}

export const createTodo = async (c:Context) => {
    const db = getDbPool()
    const body = await c.req.json() as  {todo_name:string,description:string,due_date:string,user_id:number}
    try {
        const result = await db.request()
            .input('todo_name', body.todo_name)
            .input('description', body.description)
            .input('due_date', body.due_date)
            .input('user_id', body.user_id)
            .query('INSERT INTO Todos (todo_name, description, due_date, user_id) VALUES (@todo_name, @description, @due_date, @user_id)');
        if (result.rowsAffected[0] === 0) {
            return c.json({ error: 'Todo not created' }, 500);
        }
        return c.json({ message: 'Todo created successfully 🎉' }, 201);
    } catch (error) {
        console.error('Error creating todo:', error);
        return c.json({ error: 'Failed to create todo' }, 500);
    }
}

export const updateTodo = async (c:Context) => {
    const todo_id = Number(c.req.param('todo_id'))
    const body = await c.req.json() as  {todo_name?:string,description?:string,due_date?:string}
    try {
        const db = getDbPool()  
        //check if todo exists
        const check = await db.request()
            .input('todo_id', todo_id)
            .query('SELECT * FROM Todos WHERE todo_id = @todo_id');
        // console.log("🚀 ~ updateTodo ~ check:", check)
        if (check.recordset.length === 0) {
            return c.json({ error: 'Todo not found' }, 404);
        }
        const result = await db.request()
            .input('todo_id', todo_id)
            .input('todo_name', body.todo_name)
            .input('description', body.description)
            .input('due_date', body.due_date)
            .query('UPDATE Todos SET todo_name = COALESCE(@todo_name, todo_name), description = COALESCE(@description, description), due_date = COALESCE(@due_date, due_date) OUTPUT INSERTED.* WHERE todo_id = @todo_id')
        return c.json({ message: 'Todo updated successfully 🎊', updated_todo: result.recordset[0] }, 200);
    } catch (error) {
        console.error('Error updating todo:', error);
        return c.json({ error: 'Failed to update todo' }, 500);
    }
}
    
    export const deleteTodo = async(c:Context) => {
    const todo_id = c.req.param('todo_id')
    // console.log("🚀 ~ deleteTodo ~ todo_id:", todo_id)
    const db = getDbPool()
    try {
        //check if todo exists
        const check = await db.request()
            .input('todo_id', todo_id)
            .query('SELECT * FROM Todos WHERE todo_id = @todo_id');
        if (check.recordset.length === 0) {
            return c.json({ error: 'Todo not found' }, 404);
        }
        //delete todo
        const result = await db.request()
            .input('todo_id', todo_id)
            .query('DELETE FROM Todos OUTPUT DELETED.* WHERE todo_id = @todo_id');
        return c.json({ message: 'Todo deleted Successfully', deleted_todo: result.recordset[0] }, 200);
    } catch (error) {
        console.error('Error deleting todo:', error);
        return c.json({ error: 'Failed to delete todo' }, 500);
    }
  }
    