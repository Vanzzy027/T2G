import {Hono} from 'hono'
import * as userControllers from './user.controller.js'
import { adminRoleAuth } from 'src/middleware/bearAuth.js'

const userRoutes = new Hono()



// Get all users
userRoutes.get('/users', userControllers.getAllUsers)

// Get user by user_id
userRoutes.get('/users/:user_id', userControllers.getUserById)


// Update user by user_id
userRoutes.put('/users/:user_id', userControllers.updateUser)

//update UserType
userRoutes.patch('/users/user-status/:user_id',userControllers.updateUserType)

// Delete user by user_id
userRoutes.delete('/users/:user_id', userControllers.deleteUser)



export default userRoutes