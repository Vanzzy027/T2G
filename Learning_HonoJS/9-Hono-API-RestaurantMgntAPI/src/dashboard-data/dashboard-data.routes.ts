import {Hono} from 'hono'
import * as dataControllers from './dashboard-data.controller.js'
import { adminRoleAuth } from 'src/middleware/bearAuth.js'

const dataRoutes = new Hono()



// Get admin data
dataRoutes.get('/admin-dashboard', dataControllers.getAdminData)

// Get user data by user_id
dataRoutes.get('/dashboard/:user_id', dataControllers.getUserDataById)



export default dataRoutes