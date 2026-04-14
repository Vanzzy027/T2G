import { type Context, Hono } from 'hono'
import * as menuItemControllers from './menuItem.controller.js'
import { adminRoleAuth } from 'src/middleware/bearAuth.js'
// import { createTodo, deleteTodo, getAllTodos, getTodoById, updateTodo } from './todo.controller.ts'

const menuItemRoutes = new Hono()



// Get all menu items
menuItemRoutes.get('menu-items',  menuItemControllers.getAllMenuItems)



// Get all menu items by restaurant_id
menuItemRoutes.get('menu-items/restaurant/:restaurant_id',  menuItemControllers.getAllMenuItemsByRestaurantId)

// Get menu item by ID
menuItemRoutes.get('menu-items/:menu_item_id',  menuItemControllers.getMenuItemById)

// Create a new menu item
menuItemRoutes.post('menu-items',  menuItemControllers.createMenuItem)

// Update a menu item
menuItemRoutes.put('menu-items/:menu_item_id',  menuItemControllers.updateMenuItem)

// Delete a menu item
menuItemRoutes.delete('menu-items/:menu_item_id',  menuItemControllers.deleteMenuItem)

export default menuItemRoutes