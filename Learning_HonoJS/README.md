# HonoJS Complete Learning Series 🚀

A comprehensive collection of hands-on examples and tutorials that take you from HonoJS basics to advanced web API development concepts.

## 📚 What is This Repository?

This repository contains a progressive learning path for mastering HonoJS, a fast and lightweight web framework. Each folder builds upon the previous concepts, providing practical examples and real-world implementations.

## 🗂️ Project Structure

### [1-Intro-HonoJS/](1-Intro-HonoJS/)
**Getting Started with HonoJS**
- Basic HonoJS setup and configuration
- Understanding the framework fundamentals
- Simple "Hello World" examples
- Core concepts and syntax introduction

### [2-Hono-API-TodoApp-WithoutDB/](2-Hono-API-TodoApp-WithoutDB/)
**Building Your First API**
- Complete Todo application without database
- RESTful API design principles
- In-memory data management
- HTTP methods implementation (GET, POST, PUT, DELETE)
- API testing with `.http` files

### [3-Hono-API-Routing/](3-Hono-API-Routing/)
**Advanced Routing Concepts**
- Dynamic route parameters
- Route grouping and organization
- Nested routing patterns
- Route validation and constraints
- Path matching strategies
- **Separation of Concerns Architecture**
  - Controllers Layer (HTTP request/response handling)
  - Services Layer (Business logic and data operations)
  - Routes Layer (URL mapping and organization)

### [4-Hono-API-DBConnection/](4-Hono-API-DBConnection/)
**Database Integration & Design Patterns**
- SQL Server database connection setup
- **Singleton Pattern Implementation** for connection management
- CRUD operations with persistent storage
- Database migration strategies
- Connection pooling and optimization
- Error handling and troubleshooting

### [5-Hono-API-DBConnection/](5-Hono-API-DBConnection/)
**Advanced Database Operations**
- Complex database queries
- Transaction management
- Data validation and sanitization
- Database performance optimization
- Connection lifecycle management

## 🎯 Learning Path

### Beginner Level
1. Start with **1-Intro-HonoJS** to understand framework basics
2. Build your first API with **2-Hono-API-TodoApp-WithoutDB**
3. Learn routing concepts in **3-Hono-API-Routing**

### Intermediate Level
4. Implement architectural patterns with **3-Hono-API-Routing** (Controllers, Services, Routes)
5. Add persistence with **4-Hono-API-DBConnection**
6. Master database patterns in **5-Hono-API-DBConnection**

### Advanced Level
7. Implement middleware and security patterns
8. Add authentication and authorization
9. Integrate email functionality and notifications

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/Teach2Give-Training/Learning_HonoJS.git
   cd Learning_HonoJS/Week5/Code-Demo
   ```

2. **Choose your starting point**
   - New to HonoJS? Start with `1-Intro-HonoJS/`
   - Have basic knowledge? Jump to any relevant folder

3. **Navigate to a project folder**
   ```bash
   cd 1-Intro-HonoJS
   ```

4. **Install dependencies**
   ```bash
   pnpm install
   # or npm install
   ```

5. **Follow the README in each folder**
   Each project contains its own README with specific instructions and explanations.

## 📋 Prerequisites

- **Node.js** (v18 or higher)
- **pnpm** or **npm** package manager
- **SQL Server Express** (for database projects)
- Basic understanding of JavaScript/TypeScript
- Familiarity with REST API concepts (helpful but not required)

## 🛠️ Technologies Used

- **HonoJS** - Fast, lightweight web framework
- **TypeScript** - Type-safe JavaScript development
- **Node.js** - JavaScript runtime environment
- **SQL Server** - Database management system
- **mssql** - SQL Server driver for Node.js
- **tsx** - TypeScript execution engine

## 📖 What You'll Learn

By completing this series, you'll gain expertise in:

### Core Concepts
- ✅ HonoJS framework fundamentals
- ✅ RESTful API design and implementation
- ✅ TypeScript integration and type safety
- ✅ HTTP methods and status codes

### Architecture Patterns
- ✅ **Separation of Concerns** (Controllers, Services, Routes)
- ✅ **Singleton Pattern** for database connections
- ✅ Modular application structure
- ✅ Dependency injection concepts

### Database Management
- ✅ SQL Server integration and configuration
- ✅ Connection pooling and lifecycle management
- ✅ CRUD operations and query optimization
- ✅ Error handling and debugging strategies

### Development Practices
- ✅ Code organization and best practices
- ✅ Testing strategies for web APIs
- ✅ Debugging and troubleshooting techniques
- ✅ Production deployment considerations

## 🏗️ Key Design Patterns Covered

### 1. Singleton Pattern (Database Connection)
```typescript
// Ensures single database connection across the application
let globalPool: sql.ConnectionPool | null = null;

const initDatabaseConnection = async () => {
    if (globalPool && globalPool.connected) {
        return globalPool; // Reuse existing connection
    }
    globalPool = await sql.connect(config);
    return globalPool;
};
```

### 2. Controller Pattern (Request Handling)
```typescript
// Separates HTTP logic from business logic
export class UserController {
    static async getAllUsers(c: Context) {
        const users = await UserService.getAllUsers();
        return c.json(users);
    }
}
```

### 3. Service Layer Pattern (Business Logic)
```typescript
// Encapsulates business logic and data operations
export class UserService {
    static async getAllUsers(): Promise<User[]> {
        const db = getDbPool();
        const result = await db.request().query('SELECT * FROM Users');
        return result.recordset;
    }
}
```

## 🔧 Development Setup

### For Database Projects
1. **Install SQL Server Express**
   - Download from Microsoft's official website
   - Enable SQL Server Authentication
   - Create `TodoDB` database

2. **Configure Connection**
   ```typescript
   export const Config = {
       sqlConfig: {
           server: 'localhost',
           database: 'TodoDB',
           user: 'sa',
           password: 'your_password',
           options: {
               encrypt: false,
               trustServerCertificate: true
           }
       }
   };
   ```

3. **Test Connection**
   ```bash
   npm run dev
   # Should see: "✅ Connected to MSSQL Database"
   ```

## 🧪 Testing Your APIs

Each project includes HTTP test files:

```http
### Get all users
GET http://localhost:3000/api/users

### Create new user
POST http://localhost:3000/api/users
Content-Type: application/json

{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com"
}
```

Use VS Code with the REST Client extension for easy testing.

## 🔍 Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Ensure SQL Server is running
   - Check connection string configuration
   - Verify SQL Server Authentication is enabled

2. **Multiple Connection Messages**
   - Solved by implementing Singleton Pattern
   - Use `getDbPool()` instead of `initDatabaseConnection()`

3. **TypeScript Errors**
   - Check import paths (use `.js` extensions)
   - Verify type definitions are installed

## 📚 Additional Resources

- [HonoJS Official Documentation](https://hono.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [SQL Server Express Download](https://www.microsoft.com/en-us/sql-server/sql-server-downloads)
- [Node.js Documentation](https://nodejs.org/docs/)

## 🤝 Contributing

Feel free to contribute by:
- Adding new examples or improvements
- Fixing bugs or typos
- Enhancing documentation
- Suggesting new topics or concepts

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🎓 Learning Outcomes

After completing this series, you will be able to:

- Build production-ready APIs with HonoJS
- Implement proper architectural patterns
- Handle database operations efficiently
- Debug and troubleshoot web applications
- Follow TypeScript best practices
- Design scalable and maintainable code

---

**Happy Learning! 🎉**

Start your HonoJS journey today and build amazing web APIs with confidence!

*This repository is part of the Teach2Give Training Program - empowering developers with modern web technologies.*