import type { Context } from "hono";
import * as userServices from "../users/user.service.js"
import bcrypt from "bcryptjs";
import * as authServices from "./auth.service.js"
import dotenv from "dotenv"
import jwt from "jsonwebtoken"
import { sendNotificationEmail } from "../mailer/mailer.js";

dotenv.config()


//controller functions register and login

interface LoginRequest {
    email: string;
    password: string
}

interface UserPayLoad {
    user_id: number;
    first_name: string;
    last_name: string;
    email: string;
    user_type: 'admin' | 'user'
}


//register new user
export const registerUser = async (c: Context) => {
    const body = await c.req.json() as { first_name: string, last_name: string, email: string, phone_number: string, password: string }

    try {
        //check if user/email if not exists
        const emailCheck = await userServices.getUserByEmailService(body.email)
        if (emailCheck !== null) {
            return c.json({ error: 'Email already exists 😟' }, 400);
        }

        //hash password
        //salts rounds
        const saltRound = bcrypt.genSaltSync(10)

        const hashedPassword = bcrypt.hashSync(body.password, saltRound)
        // console.log("🚀 ~ registerUser ~ hashedPassword:", hashedPassword)

        //update body object
        body.password = hashedPassword
        // console.log("🚀 ~ registerUser ~ body:", body)         


        //register a user
        const newUser = await authServices.registerUserService(body.first_name, body.last_name, body.email, body.phone_number, body.password)
        //send notification email
        
        if (newUser === "Failed to create user") {
            return c.json({ error: newUser }, 501)
        }
        
        const emailRes = await sendNotificationEmail(body.email, body.first_name, "User Registration successfull 🎊", "Welcome to Our Services! Your account has been created successfully, Please proceed to login page")
        return c.json({ message: newUser }, 201)

    } catch (error) {
        console.error('Error creating user:', error);
        return c.json({ error: 'Failed to create user' }, 500);
    }
}

//login existing user
export const loginUser = async (c: Context) => {
    //targting json
    const body = await c.req.json() as LoginRequest;

    try {
        // check if the user exist 
        const existingUser = await userServices.getUserByEmailService(body.email)
        if (existingUser === null) {
            return c.json({ error: "Invalid email or password " })
        }

        //Check  and compare if password  match
        const isPasswordValid = bcrypt.compareSync(body.password, existingUser.password)

        if (!isPasswordValid) {
            return c.json({ error: "Invalid email or password" }, 400)
        }


        //generate a jwt  token RBAC

        //jwt header ,payload and signature

        //load our secret key
        const secretKey = process.env.JWT_SECRET as string

        //payload
        const payload: UserPayLoad = {
            user_id: existingUser.user_id,
            first_name: existingUser.first_name,
            last_name: existingUser.last_name,
            email: existingUser.email,
            user_type: existingUser.user_type
        }

        //generate token
        const token = jwt.sign(payload, secretKey, { expiresIn: '1h' })
        // console.log(token)

        //prepare user info to return
        const userInfo: UserPayLoad = {
            user_id: existingUser.user_id,
            first_name: existingUser.first_name,
            last_name: existingUser.last_name,
            email: existingUser.email,
            user_type: existingUser.user_type
        }


        return c.json({
            success: true,
            message: "Login Successfully 🎊",
            token: token,
            user: userInfo
        }, 200)


    } catch (error: any) {
        console.error('Error logging in user:', error);
        return c.json({ error: error.message }, 500);
    }

}
