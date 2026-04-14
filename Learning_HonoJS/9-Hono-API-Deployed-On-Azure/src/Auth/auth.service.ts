import { getDbPool } from "../db/config.js";


//auth service  register and login functions service


//register new user
export const registerUserService = async (first_name:string,last_name:string,email:string,phone_number:string,password:string): Promise<string> => {
        const db = getDbPool(); // Get existing connection
        const query = 'INSERT INTO Users (first_name, last_name, email, phone_number, password) OUTPUT INSERTED.* VALUES (@first_name, @last_name, @email, @phone_number,@password)';
        const result = await db.request()
            .input('first_name', first_name)
            .input('last_name', last_name)
            .input('email', email)
            .input('password',password)
            .input('phone_number', phone_number)
            .query(query);
        return result.rowsAffected[0] === 1 ? "User created successfully 🎊" : "Failed to create user";
}