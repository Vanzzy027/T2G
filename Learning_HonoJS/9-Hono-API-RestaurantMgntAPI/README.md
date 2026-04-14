# 🍽️ Restaurant Management System API

A modern REST API built with **Hono.js** and **TypeScript** for comprehensive restaurant operations management. This project serves as a hands-on training exercise for learning modern web development practices.

## 📋 Project Overview

This Restaurant Management System provides a complete backend solution for restaurant operations, including menu management, order processing, user authentication, and restaurant administration. The system is designed with simplicity in mind while maintaining professional-grade architecture and security practices.

## ✨ Key Features

- **🏪 Restaurant Management** - CRUD operations for restaurant profiles
- **📜 Menu & Categories** - Dynamic menu management with categorization
- **🛒 Order Processing** - Complete order lifecycle (dine-in, takeaway, delivery)
- **👥 User Management** - Customer and staff account management
- **🔐 JWT Authentication** - Secure login and registration system
- **🗄️ SQL Server Integration** - Robust database with proper relationships

## 🛠️ Technology Stack

- **Framework**: Hono.js (Fast, lightweight web framework)
- **Language**: TypeScript
- **Database**: Microsoft SQL Server
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Zod
- **Security**: Bcrypt for password hashing
- **Runtime**: Node.js

## 🚀 Quick Start

1. **Install dependencies**

   ```bash
   pnpm install
   ```
2. **Setup database**

   - Create a SQL Server database
   - Run the `src/db/restaurant.sql` script
3. **Configure environment**

   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```
4. **Start development server**

   ```bash
   pnpm dev
   ```
5. **Access the application**

   - API: `http://localhost:4000`
   - API Documentation (Swagger UI): `http://localhost:4000/api/docs`
   - Metrics (Prometheus): `http://localhost:4000/metrics`
   - OpenAPI Specification: `http://localhost:4000/doc`

## 📚 API Documentation

The Restaurant Management API provides comprehensive documentation through multiple interfaces:

### 🌐 Interactive Documentation
- **Swagger UI**: [http://localhost:4000/api/docs](http://localhost:4000/api/docs)
  - Interactive API explorer with request/response examples
  - Built-in testing capabilities
  - Authentication support
  - Real-time API testing

### 📖 Technical Documentation
- **OpenAPI Specification**: [http://localhost:4000/doc](http://localhost:4000/doc)
  - Complete API schema in OpenAPI 3.0 format
  - Detailed endpoint specifications
  - Request/response schemas
  - Authentication requirements

### 🎯 API Overview
- **Base URL**: [http://localhost:4000/api](http://localhost:4000/api)
  - Complete endpoint listing
  - Feature overview
  - Status code reference
  - Authentication guide

### 📊 Monitoring
- **Metrics**: [http://localhost:4000/metrics](http://localhost:4000/metrics)
  - Prometheus-compatible metrics
  - Request rates and response times
  - Error rates and success metrics
  - System performance data

### 📋 Available Endpoints

#### 🔐 Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

#### 👥 User Management
- `GET /api/users` - List all users (Admin only)
- `GET /api/users/{id}` - Get user details
- `PUT /api/users/{id}` - Update user profile
- `DELETE /api/users/{id}` - Delete user (Admin only)

#### 🏢 Restaurant Management
- `GET /api/restaurants` - List restaurants (with search & pagination)
- `POST /api/restaurants` - Create restaurant (Admin only)
- `GET /api/restaurants/{id}` - Get restaurant details
- `PUT /api/restaurants/{id}` - Update restaurant (Admin only)
- `DELETE /api/restaurants/{id}` - Delete restaurant (Admin only)

#### 🏷️ Category Management
- `GET /api/categories` - List menu categories (filterable by restaurant)
- `POST /api/categories` - Create category (Admin/Staff only)
- `GET /api/categories/{id}` - Get category with menu items
- `PUT /api/categories/{id}` - Update category (Admin/Staff only)
- `DELETE /api/categories/{id}` - Delete category (Admin/Staff only)

#### 🍽️ Menu Item Management
- `GET /api/menu-items` - List menu items (with advanced filtering)
- `POST /api/menu-items` - Create menu item (Admin/Staff only)
- `GET /api/menu-items/{id}` - Get menu item details
- `PUT /api/menu-items/{id}` - Update menu item (Admin/Staff only)
- `DELETE /api/menu-items/{id}` - Delete menu item (Admin/Staff only)

#### 📦 Order Management
- `GET /api/orders` - List orders (with status filtering)
- `POST /api/orders` - Create new order
- `GET /api/orders/{id}` - Get order details with items
- `PUT /api/orders/{id}` - Update order status (Staff/Admin only)
- `DELETE /api/orders/{id}` - Cancel order

### 🔑 Authentication
All protected endpoints require a JWT Bearer token:
```
Authorization: Bearer <your-jwt-token>
```

### ✨ Key Features
- **Role-based Access Control**: Customer, Staff, Admin roles
- **Advanced Filtering**: Search, pagination, date ranges
- **Input Validation**: Comprehensive validation with detailed error messages
- **Rate Limiting**: 100 requests per hour per IP
- **CORS Support**: Cross-origin resource sharing enabled
- **Monitoring**: Prometheus metrics integration
- **Logging**: Structured request/response logging
