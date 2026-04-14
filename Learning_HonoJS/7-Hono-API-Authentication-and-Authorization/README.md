
# Hono API Authentication and Authorization

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#hono-api-authentication-and-authorization)

This project implements a secure authentication and authorization system using Hono.js, JWT tokens, and bcrypt for password hashing.

## 🔐 Features

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#-features)

* **User Registration** : Secure user registration with password hashing
* **User Login** : JWT-based authentication
* **Role-based Authorization** : Admin and User roles
* **Protected Routes** : Middleware for route protection
* **Password Security** : bcrypt for password hashing
* **Token Expiration** : 1-hour JWT token expiry

## 📋 Prerequisites

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#-prerequisites)

* Node.js (v18+)
* TypeScript
* Database (configured in your user service)

## 🛠️ Environment Variables

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#%EF%B8%8F-environment-variables)

Create a `.env` file in the root directory:

```dotenv
JWT_SECRET=your-super-secret-jwt-key-here
DATABASE_URL=your-database-connection-string
```

## 🚀 API Endpoints

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#-api-endpoints)

### Authentication

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#authentication)

#### Register User

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#register-user)

```httpspec
POST /auth/register
Content-Type: application/json

{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "phone_number": "+1234567890",
  "password": "securePassword123"
}
```

**Response:**

```json
{
  "message": "User Registered successfully 🎊"
}
```

#### Login User

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#login-user)

```httpspec
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response:**

```json
{
  "message": "Login successful 🎉",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "user_id": 1,
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "user_type": "user"
  }
}
```

## 🔒 Authorization Middleware

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#-authorization-middleware)

### Available Middlewares

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#available-middlewares)

1. **adminRoleAuth** : Only admin users
2. **userRoleAuth** : Only regular users
3. **bothRolesAuth** : Both admin and regular users

### Usage Examples

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#usage-examples)

```ts
import { Hono } from 'hono';
import { adminRoleAuth, userRoleAuth, bothRolesAuth } from './middleware/bearAuth';

const app = new Hono();

// Admin only route
app.get('/admin/users', adminRoleAuth, (c) => {
  // Only admins can access this
  const currentUser = c.user; // Access user info from token
  return c.json({ message: 'Admin dashboard' });
});

// User only route
app.get('/user/profile', userRoleAuth, (c) => {
  // Only regular users can access this
  return c.json({ message: 'User profile' });
});

// Both roles can access
app.get('/dashboard', bothRolesAuth, (c) => {
  // Both admins and users can access this
  return c.json({ message: 'Welcome to dashboard' });
});
```

## 🔑 Using JWT Tokens

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#-using-jwt-tokens)

### Client-side Storage

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#client-side-storage)

```js
// Store token after login
localStorage.setItem('authToken', response.token);

// Include in API requests
const token = localStorage.getItem('authToken');

fetch('/api/protected-route', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});
```

### Token Payload Structure

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#token-payload-structure)

```ts
{
  user_id: number;
  first_name: string;
  last_name: string;
  email: string;
  user_type: 'admin' | 'user';
  iat: number; // issued at
  exp: number; // expires at
}
```

## 🛡️ Security Features

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#%EF%B8%8F-security-features)

### Password Hashing

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#password-hashing)

* Uses bcrypt with salt rounds of 10
* Passwords are never stored in plain text

### JWT Security

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#jwt-security)

* Tokens expire after 1 hour
* Signed with secret key from environment variables
* Includes user role for authorization

### Input Validation

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#input-validation)

* Email uniqueness check during registration
* Proper error handling for invalid credentials
* Secure password comparison

## 📝 Error Responses

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#-error-responses)

### Common Error Codes

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#common-error-codes)

| Status Code | Description                          |
| ----------- | ------------------------------------ |
| 400         | Bad Request (validation errors)      |
| 401         | Unauthorized (invalid/missing token) |
| 403         | Forbidden (insufficient permissions) |
| 500         | Internal Server Error                |

### Error Response Format

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#error-response-format)

```json
{
  "error": "Error message here"
}
```

## 🧪 Testing with Thunder Client/Postman

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#-testing-with-thunder-clientpostman)

### 1. Register a User

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#1-register-a-user)

```httpspec
POST http://localhost:3000/auth/register
Content-Type: application/json

{
  "first_name": "Test",
  "last_name": "User",
  "email": "test@example.com",
  "phone_number": "+1234567890",
  "password": "password123"
}
```

### 2. Login

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#2-login)

```httpspec
POST http://localhost:3000/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

### 3. Access Protected Route

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#3-access-protected-route)

```httpspec
GET http://localhost:3000/protected-route
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

## 🔧 Customization

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#-customization)

### Adding New Roles

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#adding-new-roles)

1. Update the `UserRole` type in `bearAuth.ts`
2. Create new middleware functions
3. Update database user_type field

### Extending Token Expiry

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#extending-token-expiry)

```ts
const token = jwt.sign(payload, secretKey, { expiresIn: '24h' }); // 24 hours
```

### Adding Refresh Tokens

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#adding-refresh-tokens)

Consider implementing refresh tokens for longer sessions:

* Short-lived access tokens (15-30 minutes)
* Long-lived refresh tokens (days/weeks)
* Token refresh endpoint

## 📚 Dependencies

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#-dependencies)

```json
{
  "bcryptjs": "^2.4.3",
  "hono": "^3.x.x", 
  "jsonwebtoken": "^9.0.2",
  "dotenv": "^16.3.1"
}
```

## 🚨 Security Best Practices

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#-security-best-practices)

1. **Environment Variables** : Never commit `.env` files
2. **JWT Secret** : Use a strong, random secret key
3. **HTTPS** : Always use HTTPS in production
4. **Token Storage** : Use httpOnly cookies for better security
5. **Rate Limiting** : Implement rate limiting for auth endpoints
6. **Input Sanitization** : Validate and sanitize all inputs

## 🐛 Common Issues

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#-common-issues)

### "Invalid token" Error

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#invalid-token-error)

* Check if token is properly formatted with "Bearer " prefix
* Verify JWT_SECRET matches between sign and verify operations
* Ensure token hasn't expired

### "Unauthorized" Error

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#unauthorized-error)

* Verify user role matches required role for the route
* Check if token is included in Authorization header

### Database Connection Issues

[](https://github.com/Teach2Give-Training/Learning_HonoJS/blob/main/7-Hono-API-Authentication-and-Authorization/README.md#database-connection-issues)

* Verify DATABASE_URL is correct
* Ensure database service is running
* Check user service implementation
