# Hono.js API Routing Demo

This project demonstrates advanced routing patterns and architectural best practices in Hono.js, including:

- **Separation of Concerns**: Controllers, Services, and Routes
- **Clean Architecture**: Layered approach for maintainable code
- **Type Safety**: Full TypeScript integration
- **Error Handling**: Comprehensive error management
- **Middleware**: CORS, logging, and JSON formatting
- **RESTful API Design**: Standard HTTP methods and status codes

## 🏗️ Project Structure

```
src/
├── controllers/          # HTTP request/response handling
│   ├── userController.ts
│   └── productController.ts
├── services/            # Business logic and data operations
│   ├── userService.ts
│   └── productService.ts
├── routes/              # Route definitions and mounting
│   ├── index.ts
│   ├── userRoutes.ts
│   └── productRoutes.ts
├── types/               # TypeScript type definitions
│   ├── user.ts
│   └── product.ts
└── index.ts            # Application entry point
```

## 🚀 Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
npm start
```

The server will start on `http://localhost:3000`

## 📊 Architecture Layers

┌─────────────────┐
│   Routes Layer                   │ ← HTTP endpoints & method mapping
└─────────────────┘
         │
┌─────────────────┐
│ Controllers    			 │← Request/response handling & validation
└─────────────────┘
         │
┌─────────────────┐
│   Services      			│ ← Business logic & data operations
└─────────────────┘

### 1. **Routes Layer** (`/routes`)

- Defines HTTP endpoints and methods
- Maps URLs to controller methods
- Groups related routes together
- Handles route mounting and organization

### 2. **Controllers Layer** (`/controllers`)

- Handles HTTP requests and responses
- Validates input data
- Calls appropriate service methods
- Formats responses with proper status codes
- Manages error responses

### 3. **Services Layer** (`/services`)

- Contains business logic
- Handles data operations (CRUD)
- Implements business rules and validation
- Provides reusable functionality
- Abstract database/storage operations

### 4. **Types Layer** (`/types`)

- TypeScript interfaces and types
- Data transfer objects (DTOs)
- Response types
- Ensures type safety across layers

## 🔌 API Endpoints

### Root Endpoints

- `GET /` - Server info
- `GET /api` - API documentation
- `GET /api/health` - Health check

### User Management

- `GET /api/users` - List all users
- `GET /api/users?search=query` - Search users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Product Management

- `GET /api/products` - List all products
- `GET /api/products?category=Electronics` - Filter by category
- `GET /api/products?inStock=true` - Filter by stock status
- `GET /api/products?search=query` - Search products
- `GET /api/products/categories` - Get all categories
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

## 🧪 Testing the API

Use the included `api-tests.http` file with VS Code REST Client extension:

1. Install the "REST Client" VS Code extension
2. Open `api-tests.http`
3. Click "Send Request" above any request
4. View responses in the output panel

## 📋 Request/Response Examples

### Create User

```http
POST /api/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

### Response

```json
{
  "success": true,
  "data": {
    "id": "3",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  "message": "User created successfully"
}
```

## 🎯 Key Benefits of This Architecture

### 1. **Separation of Concerns**

- Each layer has a single responsibility
- Easy to test individual components
- Clear boundaries between layers

### 2. **Maintainability**

- Easy to locate and modify specific functionality
- Changes in one layer don't affect others
- Consistent code organization

### 3. **Scalability**

- Easy to add new features
- Services can be extracted to microservices
- Clear extension points

### 4. **Testability**

- Controllers can be tested with mock services
- Services can be tested independently
- Clear interfaces for mocking

### 5. **Type Safety**

- Full TypeScript coverage
- Compile-time error detection
- Better IDE support and intellisense

## 🔍 Code Examples

### Service Layer Example

```typescript
export class UserService {
  static async createUser(userData: CreateUserInput): Promise<User> {
    // Business logic validation
    const existingUser = users.find(u => u.email === userData.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Create and return user
    const newUser: User = {
      id: nextId.toString(),
      name: userData.name,
      email: userData.email,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    users.push(newUser);
    return newUser;
  }
}
```

### Controller Layer Example

```typescript
export class UserController {
  static async createUser(c: Context) {
    try {
      const body = await c.req.json() as CreateUserInput;

      // Input validation
      if (!body.name || !body.email) {
        return c.json({
          success: false,
          message: 'Name and email are required'
        }, 400);
      }

      // Call service
      const newUser = await UserService.createUser(body);

      // Return success response
      return c.json({
        success: true,
        data: newUser,
        message: 'User created successfully'
      }, 201);
    } catch (error) {
      // Error handling
      return c.json({
        success: false,
        message: 'Failed to create user'
      }, 500);
    }
  }
}
```

### Route Definition Example

```typescript
const userRoutes = new Hono();

userRoutes.get('/', UserController.getAllUsers);
userRoutes.post('/', UserController.createUser);
userRoutes.get('/:id', UserController.getUserById);
userRoutes.put('/:id', UserController.updateUser);
userRoutes.delete('/:id', UserController.deleteUser);

export { userRoutes };
```

## 🛠️ Advanced Features

### Error Handling

- Global error handler
- Specific error types for different scenarios
- Consistent error response format

### Middleware Integration

- CORS support for cross-origin requests
- Request logging for debugging
- Pretty JSON formatting for development

### Input Validation

- Request body validation
- Query parameter handling
- Type-safe input processing

### Response Formatting

- Consistent response structure
- Proper HTTP status codes
- Success/error indicators

## 🚀 Next Steps

1. **Add Database Integration**: Replace in-memory storage with a real database
2. **Authentication**: Add JWT or session-based authentication
3. **Validation Library**: Integrate Zod or similar for schema validation
4. **Testing**: Add unit and integration tests
5. **Documentation**: Generate OpenAPI/Swagger documentation
6. **Monitoring**: Add health checks and metrics
7. **Deployment**: Add Docker and deployment configurations

This architecture provides a solid foundation for building scalable, maintainable APIs with Hono.js!
