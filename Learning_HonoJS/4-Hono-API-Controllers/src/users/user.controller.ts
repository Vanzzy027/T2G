import { type Context } from "hono"

// In-memory user list for demonstration purposes
const users = [
    { user_id: '1', name: 'Alice', email: 'alice@example.com' },
    { user_id: '2', name: 'Bob', email: 'bob@example.com' }
]

//get all users
export const getAllUsers = (c:Context) => {
    return c.json(users)
}

//get user by user_id
export const getUserById = (c: Context) => {
    const user_id = c.req.param('user_id')
    const user = users.find(u => u.user_id === user_id)
    if (!user) {
        return c.json({ error: 'User not found' }, 404)
    }
    return c.json(user)
}

//create new user
export const createUser = async (c: Context) => {
    const body = await c.req.json()
    const newUser = {
        user_id: (users.length + 1).toString(),
        name: body.name,
        email: body.email
    }
    users.push(newUser)
    return c.json(newUser, 201)
}

//update user by user_id
export const updateUser = async (c: Context) => {
    const user_id = c.req.param('user_id')
    const user = users.find(u => u.user_id === user_id)
    if (!user) {
        return c.json({ error: 'User not found' }, 404)
    }
    const body = await c.req.json()
    user.name = body.name
    user.email = body.email
    return c.json(user)
}

//delete user by user_id
export const deleteUser = (c: Context) => {
    const user_id = c.req.param('user_id')
    const index = users.findIndex(u => u.user_id === user_id)
    if (index === -1) {
        return c.json({ error: 'User not found' }, 404)
    }
    users.splice(index, 1)
    return c.json({ message: 'User deleted successfully' })
}
