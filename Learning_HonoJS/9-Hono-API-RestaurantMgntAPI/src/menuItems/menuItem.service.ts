import { getDbPool } from "../db/dbconfig.js"

interface MenuItemsResponse {
    menu_item_id: number;
    restaurant_id: number;
    category_id: number;
    description: string;
    name: string;
    price: number;
    is_available: boolean;
    created_at: string;
}

//get all Menu Items
export const getAllMenuItemsService = async (): Promise<MenuItemsResponse[] | []> => {
    const db = getDbPool(); // Get existing connection instead of creating new one
    //select all menu items and join with categories table to get category name
    const query = `SELECT mi.*, c.name AS category_name
                   FROM MenuItems mi
                   INNER JOIN Categories c ON mi.category_id = c.category_id ORDER BY mi.created_at DESC`;
    const result = await db.request().query(query);
    return result.recordset.length > 0 ? result.recordset : [];
}

//get all Menu Items by restaurant_id
export const getAllMenuItemsByRestaurantIdService = async (restaurant_id: number): Promise<MenuItemsResponse[] | []> => {
    const db = getDbPool();
    //select menu items by restaurant_id and join with Categories table to get category name
    const query = `SELECT mi.*, c.name AS category_name
                   FROM MenuItems mi
                   INNER JOIN Categories c ON mi.category_id = c.category_id
                   WHERE mi.restaurant_id = @restaurant_id`;
    const result = await db.request()
        .input('restaurant_id', restaurant_id)
        .query(query);
    return result.recordset.length > 0 ? result.recordset : [];
}

//get Menu Item by menu_item_id
export const getMenuItemByIdService = async (menu_item_id: number): Promise<MenuItemsResponse | null> => {
    const db = getDbPool(); // Get existing connection
    const result = await db.request()
        .input('menu_item_id', menu_item_id)
        .query('SELECT * FROM MenuItems WHERE menu_item_id = @menu_item_id');
    return result.recordset[0] || null;
}

//create new Menu Item
export const createMenuItemService = async (restaurant_id: number, category_id: number, name: string, description: string, price: number, menuitem_image_url: string,prepared_time: number, is_available: boolean,quantity:number): Promise<string> => {
    const db = getDbPool(); // Get existing connection
    const result = await db.request()
        .input('restaurant_id', restaurant_id)
        .input('category_id', category_id)
        .input('name', name)
        .input('description', description)
        .input('price', price)
        .input('is_available', is_available)
        .input('menuitem_image_url', menuitem_image_url)
        .input('prepared_time', prepared_time)
        .input('quantity', quantity)
        .query('INSERT INTO MenuItems (restaurant_id, category_id, name, description, price, is_available, menuitem_image_url, prepared_time,quantity) OUTPUT INSERTED.* VALUES (@restaurant_id, @category_id, @name, @description, @price, @is_available, @menuitem_image_url, @prepared_time, @quantity)');
    return result.rowsAffected[0] === 1 ? "Menu Item Created Successfully" : "Failed create menu item try again"
}

//update Menu Item by menu_item_id
export const updateMenuItemService = async (menu_item_id: number, restaurant_id: number, category_id: number, name: string, description: string, price: number, is_available: boolean): Promise<string> => {
    const db = getDbPool();
    const result = await db.request()
        .input('menu_item_id', menu_item_id)
        .input('restaurant_id', restaurant_id)
        .input('category_id', category_id)
        .input('name', name)
        .input('description', description)
        .input('price', price)
        .input('is_available', is_available)
        .query('UPDATE MenuItems SET name = @name, description = @description, price = @price, is_available = @is_available WHERE menu_item_id = @menu_item_id');
    return result.rowsAffected[0] === 1 ? "Menu Item Updated Successfully" : "Failed to update menu item try again"
}

//update Menu Item by menu_item_id
export const updateMenuItemByIdService = async (menu_item_id: number, name: string, description: string, price: number, is_available: boolean): Promise<string> => {
    const db = getDbPool();
    const result = await db.request()
        .input('menu_item_id', menu_item_id)
        .input('name', name)
        .input('description', description)
        .input('price', price)
        .input('is_available', is_available)
        .query('UPDATE MenuItems SET name = @name, description = @description, price = @price, is_available = @is_available WHERE menu_item_id = @menu_item_id');
    return result.rowsAffected[0] === 1 ? "Menu Item Updated Successfully" : "Failed to update menu item try again"
}

//delete Menu Item by menu_item_id
export const deleteMenuItemService = async (menu_item_id: number): Promise<string> => {
    const db = getDbPool(); // Get existing connection
    const result = await db.request()
        .input('menu_item_id', menu_item_id)
        .query('DELETE FROM MenuItems OUTPUT DELETED.* WHERE menu_item_id = @menu_item_id');
    return result.rowsAffected[0] === 1 ? "Menu Item deleted successfully" : "Failed to delete Menu Item"
}

