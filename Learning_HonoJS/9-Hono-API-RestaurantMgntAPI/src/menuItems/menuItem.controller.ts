import { type Context } from "hono"
import * as menuItemService from "./menuItem.service.js"


export const getAllMenuItems = async (c: Context) => {
    const menuItems = await menuItemService.getAllMenuItemsService();
    if (menuItems.length === 0) {
        return c.json({ message: 'No menu items found' }, 404);
    }
    return c.json(menuItems);
}

//get all menu items by restaurant_id
export const getAllMenuItemsByRestaurantId = async (c: Context) => {
    const restaurant_id = parseInt(c.req.param('restaurant_id'))
    try {
        const menuItems = await menuItemService.getAllMenuItemsByRestaurantIdService(restaurant_id);
        if (menuItems.length === 0) {
            return c.json(menuItems);
        }
        return c.json(menuItems);
    } catch (error) {
        console.error('Error fetching menu items by restaurant_id:', error);
        return c.json({ error: 'Failed to fetch menu items' }, 500);
    }
}


//get menu item by menu_item_id
export const getMenuItemById = async (c: Context) => {
     const menu_item_id = parseInt(c.req.param('menu_item_id'))
    try {
        const result = await menuItemService.getMenuItemByIdService(menu_item_id);
        if (result === null) {
            return c.json({ error: 'Menu Item not found' }, 404);
        }
        return c.json(result);
    } catch (error) {
        console.error('Error fetching menu item:', error);
        return c.json({ error: 'Failed to fetch menu item' }, 500);
    }
}

//create new menu item
export const createMenuItem = async (c:Context) => {

    const body = await c.req.json() as  {restaurant_id:number,category_id:number,name:string,description:string,price:number,is_available:boolean,menuitem_image_url:string,prepared_time:number,quantity:number}
    try {
        const result = await menuItemService.createMenuItemService(body.restaurant_id, body.category_id, body.name, body.description, body.price,body.menuitem_image_url, body.prepared_time, body.is_available,body.quantity);
        if (result === "Failed create menu item try again") {
            return c.json({ message: result }, 500);
        }else {
            return c.json({ message: result}, 200);
        }
    } catch (error) {
        console.error('Error creating menu item:', error);
        return c.json({ error: 'Failed to create menu item' }, 500);
    }
}

export const updateMenuItem = async (c:Context) => {
    const menu_item_id = Number(c.req.param('menu_item_id'))
    const body = await c.req.json() as  {restaurant_id:number,category_id:number,name?:string,description?:string,price?:number,is_available?:boolean}
    try {

        //check if menu item exists
        const checkIfExists = await menuItemService.getMenuItemByIdService(menu_item_id);
        // console.log("🚀 ~ updateTodo ~ check:", check)
        if (checkIfExists === null) {
            return c.json({ error: 'Menu Item not found' }, 404);
        }
        const result = await menuItemService.updateMenuItemService( menu_item_id, body.restaurant_id, body.category_id, body.name || '', body.description || '', body.price || 0, body.is_available || false);
        if (result === "Failed to update menu item try again") {
            return c.json({ error: result }, 500);
        }
        return c.json({ message: result}, 200);
    } catch (error) {
        console.error('Error updating menu item:', error);
        return c.json({ error: 'Failed to update menu item' }, 500);
    }
}

export const deleteMenuItem = async(c:Context) => {
    const menu_item_id = parseInt(c.req.param('menu_item_id'))

    try {
        //check if menu item exists
        const check = await menuItemService.getMenuItemByIdService(menu_item_id);
        if (check === null) {
            return c.json({ error: 'Menu Item not found' }, 404);
        }
        //delete menu item
        const result = await menuItemService.deleteMenuItemService(menu_item_id);
        if (result === "Failed to delete menu item") {
            return c.json({ error: result }, 500);
        }
        return c.json({ message: result }, 200);
    } catch (error) {
        console.error('Error deleting menu item:', error);
        return c.json({ error: 'Failed to delete menu item' }, 500);
    }
}
