import { getDbPool } from "../db/dbconfig.js"

interface UserResponse {
    user_id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;
    user_type?: string;
    password: string;
}

//get all users
export const getAllUsersService = async (): Promise<UserResponse[] > => {

        const db = getDbPool(); // Get existing connection instead of creating new one
        const query = 'SELECT * FROM Users ORDER BY created_at DESC';
        const result = await db.request().query(query);
        return result.recordset;
}

//get user by user_id
export const getUserByIdService = async (user_id: number): Promise<UserResponse | null> => {
        const db = getDbPool(); // Get existing connection
        const query = 'SELECT * FROM Users WHERE user_id = @user_id';
        const result = await db.request()
            .input('user_id', user_id)
            .query(query);
        return result.recordset[0] || null;
}

//get user by email
export const getUserByEmailService = async (email: string): Promise<UserResponse | null> => {
    const db = getDbPool(); // Get existing connection
    const query = 'SELECT * FROM Users WHERE email = @email';
    const result = await db.request()
        .input('email', email)
        .query(query);
    return result.recordset[0] || null;
}



//update user by user_id
export const updateUserService = async (user_id:number, first_name:string,last_name:string,email:string,phone_number:string): Promise<string> => {
        const  db = getDbPool();
        const query = 'UPDATE Users SET first_name = @first_name, last_name = @last_name, phone_number = @phone_number, email = @email OUTPUT INSERTED.* WHERE user_id = @user_id';
        const result = await db.request()
            .input('user_id', user_id)
            .input('first_name', first_name)
            .input('last_name', last_name)
            .input('phone_number', phone_number)
            .input('email', email)
            .query(query);
        return result.rowsAffected[0] === 1 ? "User Updated Successfully" : "Failed to update user try again"
}

//update user by user_id
export const updateUserTypeService = async (user_id:number, user_type:string): Promise<string> => {
        const  db = getDbPool();
        const query = 'UPDATE Users SET user_type = @user_type OUTPUT INSERTED.* WHERE user_id = @user_id';
        const result = await db.request()
            .input('user_id', user_id)
            .input('user_type', user_type)            
            .query(query);
        return result.rowsAffected[0] === 1 ? "User Type Updated Successfully" : "Failed to update user type try again"
}

//delete user by user_id
export const deleteUserService = async (user_id:number): Promise<string> => {
        const db = getDbPool(); // Get existing connection
        const query = 'DELETE FROM Users WHERE user_id = @user_id';
        const result = await db.request()
            .input('user_id', user_id)
            .query(query);
        return result.rowsAffected[0] === 1 ? "User deleted successfully 🎊" : "Failed to delete user";
}
