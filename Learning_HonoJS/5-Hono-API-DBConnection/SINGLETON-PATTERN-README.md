# Hono.js API with SQL Server Database Connection

This project demonstrates a **Hono.js API** connected to **Microsoft SQL Server** using the **Singleton Pattern** for efficient database connection management.

## 🏗️ **Architecture Overview**

### **Singleton Pattern Implementation**

This project implements the **Singleton Pattern** for database connection management to ensure:

- **Single database connection** across the entire application
- **Resource efficiency** by reusing connection pools
- **Prevention of connection leaks** and duplicate connections
- **Centralized connection management**

## 📁 **Project Structure**

```
src/
├── db/
│   ├── dbconfig.ts          # Singleton database connection
│   └── setup.sql           # Database schema and sample data
├── users/
│   ├── user.controller.ts   # User CRUD operations
│   └── user.routes.ts       # User API routes
├── todos/
│   ├── todo.controller.ts   # Todo CRUD operations
│   └── todo.routes.ts       # Todo API routes
└── index.ts                # Main application entry point
```

## 🔄 **Singleton Pattern Implementation**

### **Database Configuration (`src/db/dbconfig.ts`)**

```typescript
import sql from 'mssql';

// Global connection pool variable (Singleton)
let globalPool: sql.ConnectionPool | null = null;

const initDatabaseConnection = async () => {
    // Return existing connection if already established
    if (globalPool && globalPool.connected) {
        console.log('♻️ Using existing database connection');
        return globalPool;
    }

    try {
        globalPool = await sql.connect(Config.sqlConfig);
        console.log('✅ Connected to MSSQL Database');
        return globalPool;
    } catch (error) {
        console.error('❌ Database Connection Failed!', error);
        throw error;
    }
};

// Export function to get the current database pool
export const getDbPool = (): sql.ConnectionPool => {
    if (!globalPool || !globalPool.connected) {
        throw new Error('Database not connected. Call initDatabaseConnection() first.');
    }
    return globalPool;
};
```

### **How the Singleton Pattern Works**

1. **Global Variable**: `globalPool` stores the single database connection instance
2. **Connection Check**: Before creating a new connection, check if one already exists
3. **Reuse**: If connection exists and is active, return the existing one
4. **Create Once**: Only create a new connection if none exists
5. **Access Method**: `getDbPool()` provides safe access to the connection

## 🚀 **Benefits of Singleton Pattern**

### **Before (Multiple Connections)**

```typescript
// ❌ Problem: Each import creates a new connection
const db1 = await initDatabaseConnection(); // Connection 1
const db2 = await initDatabaseConnection(); // Connection 2
const db3 = await initDatabaseConnection(); // Connection 3
```

**Issues:**

- Multiple database connections
- Resource waste
- Connection pool exhaustion
- Duplicate "Connected" log messages

# **After (Singleton Pattern)**

```typescript
// ✅ Solution: Single connection shared across application
const db1 = await initDatabaseConnection(); // Creates connection
const db2 = getDbPool();                   // Reuses connection
const db3 = getDbPool();                   // Reuses connection
```

**Benefits:**

- Single database connection
- Efficient resource usage
- No connection leaks
- Clean logging output

## 🔧 **Usage in Controllers**

### **Correct Usage Pattern**

```typescript
import { getDbPool } from "../db/dbconfig.js";

export const getAllUsers = async (c: Context) => {
    try {
        const db = getDbPool(); // Get existing connection
        const result = await db.request().query('SELECT * FROM Users');
        return c.json(result.recordset);
    } catch (error) {
        console.error('Error fetching users:', error);
        return c.json({ error: 'Failed to fetch users' }, 500);
    }
};
```

### **Application Startup**

```typescript
// src/index.ts
import initDatabaseConnection from './db/dbconfig.js';

// Initialize connection once at startup
initDatabaseConnection()
    .then(() => {
        // Start server after database connection is established
        serve({ fetch: app.fetch, port }, (info) => {
            console.log(`🚀 Server running on http://localhost:${info.port}`);
        });
    })
    .catch((error) => {
        console.error('Failed to initialize database:', error);
    });
```

## 🎯 **Key Design Principles**

### **1. Single Responsibility**

- `initDatabaseConnection()`: Creates and manages the connection
- `getDbPool()`: Provides safe access to the connection
- Each function has one clear purpose

### **2. Lazy Initialization**

- Connection is created only when first needed
- Subsequent calls return existing connection
- No unnecessary resource allocation

### **3. Error Handling**

- Proper error handling for connection failures
- Clear error messages for debugging
- Graceful degradation

### **4. Thread Safety**

- Uses async/await for proper synchronization
- Connection state checks before usage
- Prevents race conditions

## 📊 **Connection Flow Diagram**

```
Application Start
       ↓
initDatabaseConnection()
       ↓
   globalPool exists? ────→ YES ─→ Return existing pool
       ↓                           ↑
      NO                           │
       ↓                           │
Create new connection              │
       ↓                           │
Store in globalPool ───────────────┘
       ↓
Return new pool

Controllers
       ↓
getDbPool() ─→ Return globalPool (if connected)
       ↓
Use for queries
```

## 🛠️ **Setup Instructions**

### **1. Database Setup**

```sql
-- Create TodoDB database
CREATE DATABASE TodoDB;

-- Use the database
USE TodoDB;

-- Create Users table
CREATE TABLE Users (
    user_id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(100) NOT NULL,
    email NVARCHAR(255) UNIQUE NOT NULL,
    created_at DATETIME2 DEFAULT GETDATE()
);

-- Create Todos table
CREATE TABLE Todos (
    todo_id INT IDENTITY(1,1) PRIMARY KEY,
    title NVARCHAR(255) NOT NULL,
    description NVARCHAR(MAX),
    completed BIT DEFAULT 0,
    user_id INT,
    created_at DATETIME2 DEFAULT GETDATE(),
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

-- Insert sample data
INSERT INTO Users (name, email) VALUES 
('Alice Johnson', 'alice@example.com'),
('Bob Smith', 'bob@example.com');
```

### **2. Install Dependencies**

```bash
npm install @hono/node-server hono mssql
npm install -D @types/mssql tsx typescript
```

### **3. Configure Database Connection**

Update `src/db/dbconfig.ts` with your SQL Server details:

```typescript
export const Config = {
    sqlConfig: {
        port: 1433,
        user: 'sa',
        password: 'your_password',
        server: 'localhost',
        database: 'TodoDB',
        options: {
            encrypt: false,
            trustServerCertificate: true,
            enableArithAbort: true
        }
    }
};
```

### **4. Run the Application**

```bash
npm run dev
```

## 🎭 **Expected Console Output**

```
✅ Connected to MSSQL Database
🚀 Server running on http://localhost:3000
```

**Note:** You should see only **ONE** "Connected" message, demonstrating the singleton pattern working correctly.

## 📚 **API Endpoints**

### **Users**

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### **Todos**

- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get todo by ID
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

## 🔍 **Troubleshooting**

### **Common Issues**

1. **Multiple Connection Messages**

   - **Cause**: Not using singleton pattern
   - **Solution**: Use `getDbPool()` instead of `initDatabaseConnection()`
2. **Connection Not Found Error**

   - **Cause**: Trying to use connection before initialization
   - **Solution**: Ensure `initDatabaseConnection()` is called at startup
3. **SQL Server Connection Timeout**

   - **Cause**: SQL Server not running or incorrect configuration
   - **Solution**: Check SQL Server service and connection settings

## 🚀 **Production Considerations**

### **Environment Variables**

```bash
# .env file
DB_SERVER=localhost
DB_PORT=1433
DB_USER=sa
DB_PASSWORD=your_secure_password
DB_NAME=TodoDB
DB_ENCRYPT=false
DB_TRUST_CERT=true
```

### **Connection Pool Configuration**

```typescript
pool: {
    max: 10,        // Maximum connections
    min: 0,         // Minimum connections
    idleTimeoutMillis: 30000  // Close idle connections after 30s
}
```

### **Error Logging**

```typescript
try {
    // Database operations
} catch (error) {
    console.error('Database error:', error);
    // Log to external service (e.g., Winston, Morgan)
}
```

### 🎯 **Best Practices**

1. **Always use `getDbPool()`** in controllers, not `initDatabaseConnection()`
2. **Initialize connection at startup** before starting the server
3. **Handle connection errors gracefully** with proper error messages
4. **Use connection pooling** for better performance
5. **Implement proper logging** for monitoring and debugging
6. **Use environment variables** for configuration
7. **Test connection health** before critical operations

This singleton implementation ensures efficient, reliable database connectivity throughout your Hono.js application! 🎉
