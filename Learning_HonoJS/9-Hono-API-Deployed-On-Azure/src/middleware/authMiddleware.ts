import type { Context, Next } from "hono";
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

interface DecodedToken {
    "user_id": number;
    "first_name": string;
    "last_name": string;
    "email": string;
    "user_type": "admin" | "user";
    "iat": number;
    "exp": number
}


/**
 * Extend Hono's Context interface to include decoded user information
 * This allows us to access user data throughout the request lifecycle
 * after successful authentication
 */

declare module "hono"{
    interface Context{
        user?: DecodedToken
    }
}

//veriyToken
export const veriyToken = async (token: string, secret: string):Promise<DecodedToken | null> => {
    try {
        //verify and decode the JWT using the provided secret
        const decoded = jwt.verify(token, secret) as DecodedToken
        return decoded;
    } catch (error: any) {
        console.log("Token verification faild:", error.message)
        return null;
    }
}


type UserRole = 'admin' | 'user' | 'both'

// authMiddleware
export const authMiddleware = async (c: Context, next: Next, requiredRole: UserRole) => {
    //extract the Authorization header from the request
    const authHeader = c.req.header("Authorization")

    try {
        //check if Authorization header is present
        if (!authHeader) {
            return c.json({ error: "Authorization header is required" }, 401)
        }

        //extract the actual token by removinf the "Bearer " prefix (7char)
        const token = authHeader.substring(7)

        //verify the token using our secret key from .env file
        const decoded = await veriyToken(token, process.env.JWT_SECRET as string)


        //if token verification fails
        if (!decoded) {
            return c.json({ error: "Invalid or Expired Token" })
        }

        //check if user has the required role in this route

        if (requiredRole === "both") {
            //allow access to both admib and user
            if (decoded.user_type === "admin" || decoded.user_type === "user")
                c.user = decoded // attach user data to context for use in the route handle
            return next();
        } else if (decoded.user_type === requiredRole) {
            c.user = decoded
            return next();
        }

        //User doesnt have suffient role
        return c.json({ error: "Insufficient permissions" })


    } catch (error: any) {
        console.log("errror with checking authorization:", error.message)
        return c.json({ error: "Error checking peemissions" })

    }
}


// Admin and User , both

export const adminRoleAuth = async (c: Context, next: Next) => await authMiddleware(c, next, "admin")
export const userRoleAuth = async (c: Context, next: Next) => await authMiddleware(c, next, "user")
export const bothRoleAuth = async (c: Context, next: Next) => await authMiddleware(c, next, "both")