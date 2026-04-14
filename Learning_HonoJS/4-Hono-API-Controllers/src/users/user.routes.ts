import {Hono} from 'hono'
import { createUser, deleteUser, getAllUsers, getUserById, updateUser } from './user.controller.ts'

const userRoutes = new Hono()



// Get all users
userRoutes.get('/users', getAllUsers)

// Get user by ID
userRoutes.get('/users/:id', getUserById)
// Create a new user
userRoutes.post('/users', createUser)

//update user
userRoutes.put('/users/:id', updateUser)
//delete user
userRoutes.delete('/users/:id', deleteUser)



export default userRoutes