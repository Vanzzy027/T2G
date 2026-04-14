import {Hono} from 'hono'
import * as authControllers from './auth.controller.js'

const authRoutes = new Hono()

//route register and login
authRoutes.post('auth/register',authControllers.registerUser)

authRoutes.post('auth/login',authControllers.loginUser )









export default authRoutes