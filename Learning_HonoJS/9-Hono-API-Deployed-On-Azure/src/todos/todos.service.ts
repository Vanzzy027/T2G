import { getDbPool } from "../db/config.js"

interface Todos {
    todo_id: number;
    todo_name: string;
    description: string;
    due_date: string;
    user_id: number;
    created_at: string
}


//Get all Todo Service
export const getAllTodosService = async (): Promise<Todos[] | null> => {
    const db = getDbPool()
    const results = await db.request().query('SELECT * FROM Todos')
    return results.recordset.length > 0 ? results.recordset : null
}


//get todo by id
export const getTodoByIdService = async (todo_id: number): Promise<Todos | null> => {
    const db = getDbPool() //get existing connection
    const result = await db.request()
        .input('todo_id', todo_id)
        .query('SELECT * FROM Todos WHERE todo_id =@todo_id')

    return result.recordset[0] || null
}

//Create new todo
export const createTodoService = async (todo_name: string, description: string, due_date: string, user_id: number): Promise<string> => {
    const db = getDbPool()
    const result = await db.request()
        .input('todo_name', todo_name)
        .input('description', description)
        .input('due_date', due_date)
        .input('user_id', user_id)
        .query('INSERT INTO Todos (todo_name, description, due_date, user_id) VALUES(@todo_name,@description,@due_date,@user_id)')
    return result.rowsAffected[0] === 1 ? "Todo Created Successfully" : "Failed create todo try again"
}


//Update existing todo
export const updateTodoService = async (todo_id: number, todo_name: string, description: string, due_date: string, user_id: number): Promise<string> => {
    const db = getDbPool()
    const result = await db.request()
        .input('todo_id', todo_id)
        .input('todo_name', todo_name)
        .input('description', description)
        .input('due_date', due_date)
        .input('user_id', user_id)
        .query('UPDATE Todos SET todo_name = COALESCE(@todo_name, todo_name), description = COALESCE(@description,description),due_date = COALESCE(@due_date, due_date),user_id = COALESCE(@user_id, user_id) WHERE todo_id = @todo_id')
    return result.rowsAffected[0] === 1 ? "Todo Updated Successfully" : "Failed to update todo try again"
}

//delete by id
export const deleteTodoByIdService = async (todo_id:number):Promise<string> => {
    const db = getDbPool();
    const result = await db.request()
        .input("todo_id", todo_id)
        .query('DELETE FROM Todos WHERE todo_id = @todo_id')
    return result.rowsAffected[0] === 1 ? "Todo deleted successfully" : "Failed to delete"
}