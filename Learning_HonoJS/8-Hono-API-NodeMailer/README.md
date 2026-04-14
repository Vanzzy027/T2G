# 📧 HonoJS API with NodeMailer Integration

A comprehensive Hono.js application demonstrating email functionality using NodeMailer, featuring user authentication, JWT tokens, rate limiting, and automated email notifications.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Installation &amp; Setup](#installation--setup)
- [NodeMailer Configuration](#nodemailer-configuration)
- [Email Service Implementation](#email-service-implementation)
- [Authentication Flow](#authentication-flow)
- [API Endpoints](#api-endpoints)
- [Email Templates](#email-templates)
- [Security Features](#security-features)
- [Testing](#testing)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

This project showcases the integration of **NodeMailer** with **Hono.js** to create a production-ready email system that includes:

- **User Registration** with automated welcome emails
- **JWT Authentication** with secure token management
- **Rate Limiting** to prevent email abuse
- **HTML Email Templates** with professional styling
- **Error Handling** for robust email delivery
- **Bearer Token Authentication** for protected routes

## ✨ Features

### 🔐 **Authentication & Security**

- ✅ User registration with email verification
- ✅ JWT-based authentication system
- ✅ Password hashing with bcrypt
- ✅ Bearer token middleware protection
- ✅ Rate limiting (100 requests per hour)
- ✅ Secure email configuration

### 📧 **Email Capabilities**

- ✅ **Welcome Emails**: Automated registration confirmation
- ✅ **HTML Templates**: Professional email design
- ✅ **Gmail Integration**: SMTP configuration for Gmail
- ✅ **Delivery Status**: Email success/failure tracking
- ✅ **Error Handling**: Comprehensive email error management

### 🏗️ **Application Architecture**

- ✅ **Modular Design**: Separate services for auth, users, todos, and email
- ✅ **Middleware Stack**: Rate limiting, authentication, and logging
- ✅ **Database Integration**: MSSQL with connection pooling
- ✅ **API Testing**: Complete HTTP test suite

## 🏛️ Architecture

```
src/
├── auth/                   # Authentication module
│   ├── auth.controller.ts  # Login/Register controllers
│   ├── auth.service.ts     # User creation service
│   └── auth.route.ts       # Auth route definitions
├── mailer/                 # Email service module
│   └── mailer.ts          # NodeMailer configuration & templates
├── middleware/            # Custom middleware
│   ├── bearAuth.ts        # JWT bearer token authentication
│   └── rateLimiter.ts     # Request rate limiting
├── users/                 # User management
│   ├── user.controller.ts # User CRUD operations
│   ├── user.service.ts    # User business logic
│   └── user.routes.ts     # User API routes
├── todos/                 # Todo management
├── db/                    # Database configuration
│   ├── dbconfig.ts        # MSSQL connection setup
│   └── todo-db.sql        # Database schema
└── index.ts              # Application entry point
```

## 🚀 Installation & Setup

### **1. Clone and Install Dependencies**

```bash
# Navigate to project directory
cd 8-Hono-API-NodeMailer

# Install dependencies
pnpm install

# Dependencies include:
# - hono: Modern web framework
# - nodemailer: Email sending library
# - jsonwebtoken: JWT authentication
# - bcryptjs: Password hashing
# - mssql: SQL Server database driver
```

### **2. Environment Configuration**

Create or update `.env` file:

```env
# Database Configuration
SQL_USER=sa
SQL_PASSWORD=your_password
SQL_SERVER=localhost
SQL_PORT=1433
SQL_DATABASE=TodoDemoDB

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here

# Email Configuration (Gmail)
EMAIL_SENDER=your-email@gmail.com
EMAIL_PASSWORD=your_app_specific_password

# Application Settings
PORT=3000
NODE_ENV=development
```

### **3. Gmail Setup for Email**

#### **Enable App Passwords:**

1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Navigate to **Security** → **2-Step Verification**
3. Scroll down to **App passwords**
4. Generate a new app password for "Mail"
5. Use this password in `EMAIL_PASSWORD` environment variable

#### **Alternative Email Providers:**

```typescript
// For Outlook/Hotmail
{
  service: "hotmail",
  host: "smtp.live.com",
  port: 587,
  secure: false
}

// For Yahoo
{
  service: "yahoo",
  host: "smtp.mail.yahoo.com",
  port: 587,
  secure: false
}
```

### **4. Database Setup**

```bash
# Execute the SQL script in your SQL Server
# File: src/db/todo-db.sql
# This creates the Users and Todos tables
```

### **5. Start Development Server**

```bash
pnpm run dev

# Expected output:
# ✅ Database connected successfully
# 🚀 Server is running on http://localhost:3000
```

## 📧 NodeMailer Configuration

### **Core Email Service**

```typescript
// src/mailer/mailer.ts
import nodemailer from "nodemailer";

export const sendNotificationEmail = async (
  email: string,
  full_name: string,
  subject: string,
  message: string,
): Promise<string> => {
  try {
    // Gmail SMTP configuration
    const transporter = nodemailer.createTransporter({
      service: "gmail",
      host: 'smtp.gmail.com',
      secure: true,
      auth: {
        user: process.env.EMAIL_SENDER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    // Email options with HTML template
    const mailOptions = {
      from: process.env.EMAIL_SENDER,
      to: email,
      subject: subject,
      text: `${message}\n`,
      html: `
        <html>
        <head>
          <style>
            .email-container {
              font-family: Arial, sans-serif;
              background-color: #f9f9f9;
              padding: 20px;
              border-radius: 5px;
            }
            .btn {
              display: inline-block;
              padding: 10px 20px;
              background-color: #28a745;
              color: #ffffff;
              text-decoration: none;
              border-radius: 5px;
              transition: background-color 0.3s ease;
            }
            .btn:hover {
              background-color: #218838;
            }
          </style>
        </head>
        <body>
          <div class="email-container">  
            <h2>${subject}</h2>
             <p>Hello, <strong>${full_name}</strong>, ${message}</p>
            <p>Enjoy Our Services!</p>        
          </div>
        </body>
        </html>
      `,
    };

    // Send email and handle response
    const mailRes = await transporter.sendMail(mailOptions);
   
    if (mailRes.accepted.length > 0) {
      return "Notification email sent successfully";
    } else if (mailRes.rejected.length > 0) {
      return "Notification email not sent, please try again";
    } else {
      return "Email server error";
    }
  } catch (error) {
    console.error(error);
    return "Email server error";
  }
};
```

### **Configuration Options**

```typescript
// Advanced transporter configuration
const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST,           // SMTP server
  port: parseInt(process.env.SMTP_PORT), // Port (587 for TLS, 465 for SSL)
  secure: process.env.SMTP_SECURE === 'true', // true for 465, false for 587
  auth: {
    user: process.env.EMAIL_SENDER,     // Email address
    pass: process.env.EMAIL_PASSWORD,   // App password
  },
  tls: {
    rejectUnauthorized: false // For development only
  }
});
```

## 🔐 Authentication Flow

### **User Registration with Email**

```typescript
// src/auth/auth.controller.ts
export const createUser = async (c: Context) => {
    const body = await c.req.json() as CreateUserRequest;

    try {
        // 1. Check if email already exists
        const emailCheck = await getUserByEmailService(body.email);
        if (emailCheck !== null) {
            return c.json({ error: 'Email already exists 😟' }, 400);
        }

        // 2. Hash password with bcrypt
        const saltRounds = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(body.password, saltRounds);
        body.password = hashedPassword;

        // 3. Save user to database
        const result = await authServices.createUserService(
            body.first_name, 
            body.last_name, 
            body.email, 
            body.phone_number, 
            body.password
        );

        // 4. Send welcome email
        const emailResult = await sendNotificationEmail(
            body.email,
            body.first_name,
            "User Registration Successful 🎊", 
            "Welcome to Our Service! Your account has been created successfully. Please proceed to login."
        );
    
        if (result === "User Registered successfully 🎊") {
            return c.json({ 
                message: result, 
                emailResult: emailResult 
            }, 201);
        }
    
        return c.json({ error: result }, 500);
    } catch (error: any) {
        console.error('Error creating user:', error);
        return c.json({ error: error.message }, 500);
    }
}
```

### **JWT Token Generation**

```typescript
// Login with JWT token creation
export const loginUser = async (c: Context) => {
    const body = await c.req.json() as LoginRequest;
  
    try {
        // 1. Verify user credentials
        const existingUser = await getUserByEmailService(body.email);
        if (existingUser === null) {
            return c.json({ error: 'Invalid email or password 😟' }, 400);
        }

        // 2. Validate password
        const isPasswordValid = bcrypt.compareSync(body.password, existingUser.password);
        if (!isPasswordValid) {
            return c.json({ error: 'Invalid email or password 😟' }, 400);
        }

        // 3. Create JWT payload
        const payload: UserPayload = {
            user_id: existingUser.user_id,
            first_name: existingUser.first_name,
            last_name: existingUser.last_name,
            email: existingUser.email,
            user_type: existingUser.user_type === 'admin' ? 'admin' : 'user'
        };

        // 4. Generate JWT token
        const secretKey = process.env.JWT_SECRET as string;
        const token = jwt.sign(payload, secretKey, { expiresIn: '1h' });

        // 5. Return token and user info
        return c.json({ 
            message: 'Login successful 🎉', 
            token: token, 
            userInfo: payload 
        }, 200);

    } catch (error: any) {
        console.error('Error logging in user:', error);
        return c.json({ error: error.message }, 500);
    }
}
```

## 🛡️ Security Features

### **Rate Limiting**

```typescript
// src/middleware/rateLimiter.ts
import { limiter } from 'hono-rate-limiter';

export const rateLimiter = limiter({
  windowMs: 60 * 60 * 1000, // 1 hour
  limit: 100, // Limit each IP to 100 requests per hour
  message: 'Too many requests, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});
```

### **Bearer Token Authentication**

```typescript
// src/middleware/bearAuth.ts
import jwt from 'jsonwebtoken';
import { Context, Next } from 'hono';

export const bearerAuth = async (c: Context, next: Next) => {
  const authHeader = c.req.header('Authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.json({ error: 'Authorization token required' }, 401);
  }

  const token = authHeader.substring(7); // Remove 'Bearer ' prefix
  
  try {
    const secretKey = process.env.JWT_SECRET as string;
    const decoded = jwt.verify(token, secretKey);
  
    // Attach user info to context
    c.set('user', decoded);
    await next();
  } catch (error) {
    return c.json({ error: 'Invalid or expired token' }, 401);
  }
};
```

## 📋 API Endpoints

### **Authentication Endpoints**

| Method | Endpoint               | Description       | Email Sent       |
| ------ | ---------------------- | ----------------- | ---------------- |
| POST   | `/api/auth/register` | User registration | ✅ Welcome email |
| POST   | `/api/auth/login`    | User login        | ❌ No email      |

### **Protected User Endpoints**

| Method | Endpoint           | Description    | Auth Required   |
| ------ | ------------------ | -------------- | --------------- |
| GET    | `/api/users`     | Get all users  | ✅ Bearer token |
| GET    | `/api/users/:id` | Get user by ID | ✅ Bearer token |
| PUT    | `/api/users/:id` | Update user    | ✅ Bearer token |
| DELETE | `/api/users/:id` | Delete user    | ✅ Bearer token |

### **Todo Endpoints**

| Method | Endpoint           | Description   | Auth Required   |
| ------ | ------------------ | ------------- | --------------- |
| GET    | `/api/todos`     | Get all todos | ✅ Bearer token |
| POST   | `/api/todos`     | Create todo   | ✅ Bearer token |
| PUT    | `/api/todos/:id` | Update todo   | ✅ Bearer token |
| DELETE | `/api/todos/:id` | Delete todo   | ✅ Bearer token |

## 📧 Email Templates

### **Welcome Email Template**

```html
<html>
<head>
  <style>
    .email-container {
      font-family: Arial, sans-serif;
      background-color: #f9f9f9;
      padding: 20px;
      border-radius: 5px;
      max-width: 600px;
      margin: 0 auto;
    }
    .header {
      background-color: #28a745;
      color: white;
      padding: 20px;
      text-align: center;
      border-radius: 5px 5px 0 0;
    }
    .content {
      padding: 20px;
      background-color: white;
    }
    .btn {
      display: inline-block;
      padding: 10px 20px;
      background-color: #28a745;
      color: #ffffff;
      text-decoration: none;
      border-radius: 5px;
      transition: background-color 0.3s ease;
    }
    .btn:hover {
      background-color: #218838;
    }
    .footer {
      text-align: center;
      padding: 20px;
      color: #666;
      font-size: 12px;
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header">
      <h1>Welcome to Our Platform! 🎉</h1>
    </div>
    <div class="content">
      <h2>User Registration Successful 🎊</h2>
      <p>Hello, <strong>${full_name}</strong>,</p>
      <p>Welcome to Our Service! Your account has been created successfully. Please proceed to login.</p>
      <p>
        <a href="http://localhost:3000/api/auth/login" class="btn">
          Login to Your Account
        </a>
      </p>
      <p>Enjoy Our Services!</p>
    </div>
    <div class="footer">
      <p>This email was sent automatically. Please do not reply.</p>
    </div>
  </div>
</body>
</html>
```

### **Custom Email Templates**

```typescript
// Enhanced email service with templates
export const sendWelcomeEmail = async (email: string, firstName: string) => {
  const subject = "Welcome to Our Platform! 🎉";
  const message = `Welcome to Our Service! Your account has been created successfully. Please proceed to login.`;
  
  return await sendNotificationEmail(email, firstName, subject, message);
};

export const sendPasswordResetEmail = async (email: string, firstName: string, resetToken: string) => {
  const subject = "Password Reset Request 🔒";
  const message = `You requested a password reset. Click the link below to reset your password: 
                  ${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
  
  return await sendNotificationEmail(email, firstName, subject, message);
};

export const sendTodoNotificationEmail = async (email: string, firstName: string, todoName: string) => {
  const subject = "New Todo Created! 📝";
  const message = `Your todo "${todoName}" has been created successfully. You can manage it from your dashboard.`;
  
  return await sendNotificationEmail(email, firstName, subject, message);
};
```

## 🧪 Testing

### **Manual Testing with HTTP Client**

```http
# User Registration (sends welcome email)
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "first_name": "John",
  "last_name": "Doe",
  "phone_number": "0712345678",
  "email": "john.doe@example.com",
  "password": "password123"
}

# Expected Response:
{
  "message": "User Registered successfully 🎊",
  "emailResult": "Notification email sent successfully"
}
```

### **Email Delivery Testing**

```typescript
// Test email functionality
export const testEmailService = async () => {
  try {
    const result = await sendNotificationEmail(
      "test@example.com",
      "Test User",
      "Test Email",
      "This is a test email to verify email functionality."
    );
    console.log("Email test result:", result);
  } catch (error) {
    console.error("Email test failed:", error);
  }
};
```

### **Authentication Flow Testing**

```http
# 1. Register user (check email inbox)
POST http://localhost:3000/api/auth/register
Content-Type: application/json
{
  "first_name": "Test",
  "last_name": "User",
  "email": "test@example.com",
  "phone_number": "0712345678",
  "password": "password123"
}

# 2. Login to get JWT token
POST http://localhost:3000/api/auth/login
Content-Type: application/json
{
  "email": "test@example.com",
  "password": "password123"
}

# 3. Use token for protected routes
GET http://localhost:3000/api/users
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

## 🎯 Best Practices

### **Email Security**

```typescript
// ✅ Use environment variables for sensitive data
const transporter = nodemailer.createTransporter({
  auth: {
    user: process.env.EMAIL_SENDER,    // Never hardcode
    pass: process.env.EMAIL_PASSWORD,  // Use app passwords
  },
});

// ✅ Validate email addresses
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// ✅ Rate limit email sending
const emailRateLimit = limiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5, // 5 emails per 15 minutes per IP
  message: 'Too many emails sent, please try again later.',
});
```

### **Error Handling**

```typescript
// ✅ Comprehensive error handling
export const sendEmailWithRetry = async (
  email: string, 
  subject: string, 
  message: string, 
  retries: number = 3
): Promise<string> => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const result = await sendNotificationEmail(email, "User", subject, message);
      if (result === "Notification email sent successfully") {
        return result;
      }
    } catch (error) {
      console.error(`Email attempt ${attempt} failed:`, error);
      if (attempt === retries) {
        return "Email delivery failed after multiple attempts";
      }
      // Wait before retry
      await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
    }
  }
  return "Email delivery failed";
};
```

### **Email Templates Management**

```typescript
// ✅ Organize templates in separate files
// templates/welcome.html
// templates/password-reset.html
// templates/notification.html

export const loadEmailTemplate = (templateName: string, variables: Record<string, string>): string => {
  let template = fs.readFileSync(`templates/${templateName}.html`, 'utf8');
  
  // Replace variables in template
  Object.keys(variables).forEach(key => {
    template = template.replace(new RegExp(`{{${key}}}`, 'g'), variables[key]);
  });
  
  return template;
};
```

## 🐛 Troubleshooting

### **Common Email Issues**

#### **Gmail Authentication Errors**

```
Error: Invalid login: 535-5.7.8 Username and Password not accepted
```

**Solution:**

1. Enable 2-Factor Authentication on Gmail
2. Generate App-Specific Password
3. Use app password instead of regular password

#### **SMTP Connection Timeout**

```
Error: Connection timeout
```

**Solution:**

```typescript
const transporter = nodemailer.createTransporter({
  // ... other config
  connectionTimeout: 60000, // 60 seconds
  greetingTimeout: 30000,   // 30 seconds
  socketTimeout: 60000,     // 60 seconds
});
```

#### **Email Not Delivered**

```
Email sent but not received in inbox
```

**Solution:**

1. Check spam/junk folder
2. Verify sender reputation
3. Use proper email formatting
4. Check DKIM/SPF records

### **Database Connection Issues**

```
Error: Failed to connect to MSSQL database
```

**Solution:**

1. Verify SQL Server is running
2. Check connection string in `.env`
3. Ensure SQL Server allows remote connections
4. Verify firewall settings

### **JWT Token Issues**

```
Error: Invalid or expired token
```

**Solution:**

1. Check JWT_SECRET in environment
2. Verify token expiration time
3. Ensure proper Bearer token format
4. Check token generation logic

## 🏁 Conclusion

This HonoJS application with NodeMailer integration provides:

✅ **Complete Email System** - Registration emails, notifications, and templates
✅ **Secure Authentication** - JWT tokens with password hashing
✅ **Rate Limiting** - Protection against abuse and spam
✅ **Professional Templates** - HTML emails with CSS styling
✅ **Error Handling** - Robust email delivery management
✅ **Testing Suite** - Complete API testing with HTTP files
✅ **Production Ready** - Environment configuration and security best practices

The implementation demonstrates how to build a scalable, secure email system that can handle user registration, authentication, and notification workflows in a modern web application.

### **Next Steps:**

1. Add email verification for user accounts
2. Implement password reset via email
3. Create email templates for different notification types
4. Add email queue system for high-volume sending
5. Integrate with email analytics services

Happy coding! 🚀📧
