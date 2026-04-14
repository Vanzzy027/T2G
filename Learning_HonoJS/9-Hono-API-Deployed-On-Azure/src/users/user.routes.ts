import {Hono} from 'hono'
import { deleteUser, getAllUsers, getUserById, updateUser } from './user.controller.js'
import { adminRoleAuth, bothRoleAuth, userRoleAuth } from '../middleware/authMiddleware.js'

 const userRoutes = new Hono()

userRoutes.get('users',adminRoleAuth, getAllUsers)

//Get on User /users/:id - Get a specific user using Id
userRoutes.get('users/:user_id',bothRoleAuth, getUserById)


//POST /users - Create a new User
// userRoutes.post('users', createUser )

//PUT /users/:id - Update a specific User
userRoutes.put('users/:user_id',updateUser )

//DELETE /users/:id - Delete a specific User
userRoutes.delete('users/:user_id', deleteUser)

export default userRoutes;

