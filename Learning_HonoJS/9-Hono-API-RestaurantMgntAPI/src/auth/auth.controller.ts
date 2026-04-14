import bcrypt from "bcryptjs";
import { type Context } from "hono";
import { getUserByEmailService } from "src/users/user.service.js";
import * as authServices from "./auth.service.js";
import { UserRegistrationSchema } from "src/validators/user.validators.js";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv';
import { sendNotificationEmail } from "src/mailer/mailer.js";

dotenv.config();

//type definition for user registration body
interface CreateUserRequest {
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;
    password: string;
}

//type definition for login body
interface LoginRequest {
    email: string;
    password: string;
}

//type definition for user payload in token
interface UserPayload {
    user_id: number;
    first_name: string;
    last_name: string;
    email: string;
    user_type: 'customer' | 'admin' | 'staff';
}


//Register new user
export const createUser = async (c: Context) => {
    const body = await c.req.json() as CreateUserRequest;

    try {

        // // Validate user input
        // const validation = UserRegistrationSchema.safeParse(body);
        // if (!validation.success) {
        //     // return c.json({ error: validation.error.issues }, 400);

        //     // Extract only the error messages from Zod validation
        //     const errorMessages = validation.error.issues.map(issue => ({
        //         field: issue.path.join('.'),
        //         message: issue.message
        //     }));
        //     return c.json({
        //         error: "Validation failed",
        //         details: errorMessages
        //     }, 400);
        // }

        //check if user email exists
        const emailCheck = await getUserByEmailService(body.email);
        if (emailCheck !== null) {
            return c.json({ error: 'Email already exists 😟' }, 400);
        }

        //hash password
        const saltRounds = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(body.password, saltRounds);
        body.password = hashedPassword;

        //insert user with hashed password to DB
        const result = await authServices.createUserService(body.first_name, body.last_name, body.email, body.phone_number, body.password);
        //send notification email
        // const emailResult = await sendNotificationEmail(body.email, body.first_name, "User Registration Successful 🎊", "Welcome to Our Service! Your account has been created successfully Please proceed to login.");

        if (result === "User Registered successfully 🎊") {
            return c.json({ message: result }, 201);
        }
        return c.json({ error: result }, 500);
    } catch (error: any) {
        console.error('Error creating user:', error);
        return c.json({ error: error.message }, 500);
    }
}

//Login user
export const loginUser = async (c: Context) => {
    const body = await c.req.json() as LoginRequest;
    try {
        //check if user email exists
        const existingUser = await getUserByEmailService(body.email);
        if (existingUser === null) {
            return c.json({ error: 'Invalid email or password 😟' }, 400);
        }

        //check if password is correct
        const isPasswordValid = bcrypt.compareSync(body.password, existingUser.password);
        if (!isPasswordValid) {
            return c.json({ error: 'Invalid email or password 😟' }, 400);
        }

        //generate and return token

        //generate payload
        // normalize user_type to ensure it matches the expected union type
        const userType: UserPayload["user_type"] = existingUser.user_type === 'admin' ? 'admin' : 'customer';
        const payload: UserPayload = {
            user_id: existingUser.user_id,
            first_name: existingUser.first_name,
            last_name: existingUser.last_name,
            email: existingUser.email,
            user_type: userType
        };

        //load our secret key
        const secretKey = process.env.JWT_SECRET as string;

        //generate token
        const token = "Bearer " + jwt.sign(payload, secretKey, { expiresIn: '1h' });

        //prepare user info to return
        const userInfo: UserPayload = {
            user_id: existingUser.user_id,
            first_name: existingUser.first_name,
            last_name: existingUser.last_name,
            email: existingUser.email,
            user_type: userType
        };

        //return token and user info
        return c.json({ message: 'Login successful 🎉', token: token, userInfo: userInfo }, 200);

    } catch (error: any) {
        console.error('Error logging in user:', error);
        return c.json({ error: error.message }, 500);
    }
}
