import { type Context } from "hono"
import { getDbPool } from "../db/dbconfig.js"

//get all users
export const getAllUsers = async (c: Context) => {
    try {
        const db = getDbPool(); // Get existing connection instead of creating new one
        const result = await db.request().query('SELECT * FROM Users');
        // console.log("🚀 ~ getAllUsers ~ result:", result)
        if (result.recordset.length === 0) {
            return c.json({ message: 'No users found' }, 404);
        }
        return c.json(result.recordset);
    } catch (error) {
        console.error('Error fetching users:', error);
        return c.json({ error: 'Failed to fetch users' }, 500);
    }
}

//get user by user_id
export const getUserById = async (c: Context) => {
    const user_id = c.req.param('user_id')
    console.log("🚀 ~ getUserById ~ user_id:", user_id)
    try {
        const db = getDbPool(); // Get existing connection
        const result = await db.request()
            .input('user_id', user_id)
            .query('SELECT * FROM Users WHERE user_id = @user_id');
        if (result.recordset.length === 0) {
            return c.json({ error: 'User not found' }, 404);
        }
        return c.json(result.recordset[0]);
    } catch (error) {
        console.error('Error fetching user:', error);
        return c.json({ error: 'Failed to fetch user' }, 500);
    }
}

//create new user
export const createUser = async (c: Context) => {
    const body = await c.req.json() as {first_name:string,last_name:string,email:string,phone_number:string}
   
    try {
        const db = getDbPool(); // Get existing connection

        //create user email if not exists
        const emailCheck = await db.request()
            .input('email', body.email)
            .query('SELECT * FROM Users WHERE email = @email');
        if (emailCheck.recordset.length > 0) {
            return c.json({ error: 'Email already exists' }, 400);
        }

        //insert user

        const result = await db.request()
            .input('first_name', body.first_name)
            .input('last_name', body.last_name)
            .input('email', body.email)
            .input('phone_number', body.phone_number)
            .query('INSERT INTO Users (first_name, last_name, email, phone_number) OUTPUT INSERTED.* VALUES (@first_name, @last_name, @email, @phone_number)');

        return c.json(result.recordset[0], 201);
    } catch (error) {
        console.error('Error creating user:', error);
        return c.json({ error: 'Failed to create user' }, 500);
    }
}


//update user by user_id
export const updateUser = async (c: Context) => {
    try {
        const user_id = c.req.param('user_id')
        const body = await c.req.json()
        const db = getDbPool(); // Get existing connection

        //check if user exists
        const checkExists = await db.request()
            .input('user_id', user_id)
            .query('SELECT * FROM Users WHERE user_id = @user_id');
        if (checkExists.recordset.length === 0) {
            return c.json({ error: 'User not found' }, 404);
        }

        const result = await db.request()
            .input('user_id', user_id)
            .input('first_name', body.first_name)
            .input('last_name', body.last_name)
            .input('phone_number', body.phone_number)
            .input('email', body.email)
            .query('UPDATE Users SET first_name = @first_name, last_name = @last_name, phone_number = @phone_number, email = @email OUTPUT INSERTED.* WHERE user_id = @user_id');
        if (result.recordset.length === 0) {
            return c.json({ error: 'User not found' }, 404);
        }

        return c.json(result.recordset[0]);
    } catch (error) {
        console.error('Error updating user:', error);
        return c.json({ error: 'Failed to update user' }, 500);
    }
}


//delete user by user_id
export const deleteUser = async (c: Context) => {
    try {
        const user_id = c.req.param('user_id')
        const db = getDbPool(); // Get existing connection

        //check if user exists
        const check = await db.request()
            .input('user_id', user_id)
            .query('SELECT * FROM Users WHERE user_id = @user_id');
        if (check.recordset.length === 0) {
            return c.json({ error: 'User not found' }, 404);
        }

        //delete user if exists
        const result = await db.request()
            .input('user_id', user_id)
            .query('DELETE FROM Users OUTPUT DELETED.* WHERE user_id = @user_id');
       
        return c.json({ message: 'User deleted successfully', deleted_user: result.recordset[0] }, 200);
    } catch (error) {
        console.error('Error deleting user:', error);
        return c.json({ error: 'Failed to delete user' }, 500);
    }
}
