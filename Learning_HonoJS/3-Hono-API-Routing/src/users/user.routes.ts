import {Hono} from 'hono'

const userRoutes = new Hono()

// In-memory user list for demonstration purposes

const users = [
    { user_id: '1', name: 'Alice', email: 'alice@example.com' },
    { user_id: '2', name: 'Bob', email: 'bob@example.com' }
]

// Get all users
userRoutes.get('/users', (c) => {
    return c.json(users)
})

// Get user by ID
userRoutes.get('/users/:user_id', (c) => {
    const user_id = c.req.param('user_id')
    const user = users.find(u => u.user_id === user_id)
    if (!user) {
        return c.json({ error: 'User not found' }, 404)
    }
    return c.json(user)
})
// Create a new user
userRoutes.post('/users', async (c) => {
    const body = await c.req.json() as { name: string; email: string }
    const newUser = {
        user_id: (users.length + 1).toString(),  // Simple ID generation
        name: body.name,
        email: body.email
    }
    users.push(newUser)
    return c.json(newUser, 201)
})

// Update a user
userRoutes.put('/users/:user_id', async (c) => {
    const user_id = c.req.param('user_id')
    const user = users.find(u => u.user_id === user_id)
    if (!user) {
        return c.json({ error: 'User not found' }, 404)
    }
    const body = await c.req.json()
    user.name = body.name
    user.email = body.email
    return c.json(user)
})

// Delete a user
userRoutes.delete('/users/:user_id', (c) => {
    const user_id = c.req.param('user_id')
    const index = users.findIndex(u => u.user_id === user_id)
    if (index === -1) {
        return c.json({ error: 'User not found' }, 404)
    }
    users.splice(index, 1)
    return c.json({ message: 'User deleted' })
})

export default userRoutes