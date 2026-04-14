import { serve } from '@hono/node-server';
import { type Context, Hono } from 'hono';
import userRoutes from './users/user.routes.js';
import initDatabaseConnection from './db/dbconfig.js'
import { logger } from 'hono/logger'
import { prometheus } from '@hono/prometheus';
import { limiter } from './middleware/rateLimiter.js';
import authRoutes from './auth/auth.route.js';
import restaurantRoutes from './restaurant/restaurant.routes.js';
import categoryRoutes from './categories/category.routes.js';
import menuItemRoutes from './menuItems/menuItem.routes.js';
import ordersRoutes from './order/order.routes.js';
import orderItemRoutes from './orderItems/orderItem.routes.js';
import { readFile } from 'fs/promises';
import { cors } from 'hono/cors';
import { swaggerUI } from '@hono/swagger-ui'
import dataRoutes from './dashboard-data/dashboard-data.routes.js';


// OpenAPI document
const openApiDoc = {
  openapi: '3.0.0',
  info: {
    title: 'Restaurant Management API',
    version: '1.0.0',
    description: 'Comprehensive API documentation for the Restaurant Management System built with Hono.js',
    contact: {
      name: 'API Support',
      email: 'support@restaurant-api.com'
    },
    license: {
      name: 'MIT',
      url: 'https://opensource.org/licenses/MIT'
    }
  },
  servers: [
    {
      url: 'http://localhost:4000',
      description: 'Development server'
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter JWT token'
      }
    }
  },
  tags: [
    { name: 'Authentication', description: 'User authentication and authorization' },
    { name: 'Users', description: 'User management operations' },
    { name: 'Restaurants', description: 'Restaurant management operations' },
    { name: 'Categories', description: 'Menu category management' },
    { name: 'Menu Items', description: 'Menu item management' },
    { name: 'Orders', description: 'Order management and processing' }
  ],
  paths: {
    // ==================== AUTH ROUTES ====================
    '/api/auth/register': {
      post: {
        tags: ['Authentication'],
        summary: 'Register a new user',
        description: 'Create a new user account with email and password',
        requestBody: {
          description: 'User registration data',
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  first_name: {
                    type: 'string',
                    example: 'John',
                    description: 'User\'s first name'
                  },
                  last_name: {
                    type: 'string',
                    example: 'Doe',
                    description: 'User\'s last name'
                  },
                  email: {
                    type: 'string',
                    format: 'email',
                    example: 'john.doe@example.com',
                    description: 'Valid email address'
                  },
                  phone_number: {
                    type: 'string',
                    example: '+254712345678',
                    description: 'Phone number with country code'
                  },
                  password: {
                    type: 'string',
                    format: 'password',
                    example: 'SecurePassword123!',
                    description: 'Strong password (min 8 characters)'
                  }
                },
                required: ['first_name', 'last_name', 'email', 'phone_number', 'password']
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'User registered successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string', example: 'User registered successfully' },
                    user_id: { type: 'integer', example: 123 }
                  }
                }
              }
            }
          },
          '400': {
            description: 'Invalid input data or email already exists',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string', example: 'Email already exists' },
                    errors: { type: 'array', items: { type: 'string' } }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/auth/login': {
      post: {
        tags: ['Authentication'],
        summary: 'User login',
        description: 'Authenticate user and return JWT token',
        requestBody: {
          description: 'User login credentials',
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: {
                    type: 'string',
                    format: 'email',
                    example: 'john.doe@example.com'
                  },
                  password: {
                    type: 'string',
                    format: 'password',
                    example: 'SecurePassword123!'
                  }
                },
                required: ['email', 'password']
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Login successful, returns JWT token',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    message: { type: 'string', example: 'Login successful' },
                    token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
                    user: {
                      type: 'object',
                      properties: {
                        user_id: { type: 'integer', example: 123 },
                        first_name: { type: 'string', example: 'John' },
                        last_name: { type: 'string', example: 'Doe' },
                        email: { type: 'string', example: 'john.doe@example.com' },
                        user_type: { type: 'string', example: 'customer' }
                      }
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized, invalid credentials',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Invalid email or password' }
                  }
                }
              }
            }
          }
        }
      }
    },

    // ==================== USER ROUTES ====================
    '/api/users': {
      get: {
        tags: ['Users'],
        summary: 'Get all users',
        description: 'Retrieve a paginated list of all registered users (Admin only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', example: 1, default: 1 },
            description: 'Page number for pagination'
          },
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', example: 10, default: 10 },
            description: 'Number of users per page'
          }
        ],
        responses: {
          '200': {
            description: 'A paginated list of users',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    users: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          user_id: { type: 'integer', example: 1 },
                          first_name: { type: 'string', example: 'John' },
                          last_name: { type: 'string', example: 'Doe' },
                          email: { type: 'string', example: 'john@example.com' },
                          phone_number: { type: 'string', example: '0712345678' },
                          user_type: { type: 'string', example: 'customer' },
                          created_at: { type: 'string', format: 'date-time' },
                          updated_at: { type: 'string', format: 'date-time' }
                        }
                      }
                    },
                    pagination: {
                      type: 'object',
                      properties: {
                        total: { type: 'integer', example: 100 },
                        page: { type: 'integer', example: 1 },
                        limit: { type: 'integer', example: 10 },
                        totalPages: { type: 'integer', example: 10 }
                      }
                    }
                  }
                }
              }
            }
          },
          '401': { description: 'Unauthorized - Invalid or missing token' },
          '403': { description: 'Forbidden - Admin access required' }
        }
      }
    },
    '/api/users/{user_id}': {
      get: {
        tags: ['Users'],
        summary: 'Get user by ID',
        description: 'Retrieve a specific user by their ID',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'user_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 123 },
            description: 'User ID'
          }
        ],
        responses: {
          '200': {
            description: 'User details',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    user_id: { type: 'integer', example: 123 },
                    first_name: { type: 'string', example: 'John' },
                    last_name: { type: 'string', example: 'Doe' },
                    email: { type: 'string', example: 'john.doe@example.com' },
                    phone_number: { type: 'string', example: '+254712345678' },
                    user_type: { type: 'string', example: 'customer' },
                    created_at: { type: 'string', format: 'date-time' },
                    updated_at: { type: 'string', format: 'date-time' }
                  }
                }
              }
            }
          },
          '404': { description: 'User not found' },
          '401': { description: 'Unauthorized' }
        }
      },
      put: {
        tags: ['Users'],
        summary: 'Update user',
        description: 'Update user information (Own profile or Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'user_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 123 },
            description: 'User ID'
          }
        ],
        requestBody: {
          description: 'User data to update',
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  first_name: { type: 'string', example: 'John' },
                  last_name: { type: 'string', example: 'Doe' },
                  email: { type: 'string', format: 'email', example: 'john.doe@example.com' },
                  phone_number: { type: 'string', example: '+254712345678' }
                }
              }
            }
          }
        },
        responses: {
          '200': { description: 'User updated successfully' },
          '400': { description: 'Invalid input data' },
          '404': { description: 'User not found' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden' }
        }
      },
      delete: {
        tags: ['Users'],
        summary: 'Delete user',
        description: 'Delete a user account (Admin only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'user_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 123 },
            description: 'User ID'
          }
        ],
        responses: {
          '200': { description: 'User deleted successfully' },
          '404': { description: 'User not found' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden - Admin access required' }
        }
      }
    },

    // ==================== RESTAURANT ROUTES ====================
    '/api/restaurants': {
      get: {
        tags: ['Restaurants'],
        summary: 'Get all restaurants',
        description: 'Retrieve a list of all restaurants with optional filtering',
        parameters: [
          {
            name: 'search',
            in: 'query',
            schema: { type: 'string', example: 'pizza' },
            description: 'Search restaurants by name or description'
          },
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', example: 1, default: 1 },
            description: 'Page number for pagination'
          }
        ],
        responses: {
          '200': {
            description: 'A list of restaurants',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      restaurant_id: { type: 'integer', example: 1 },
                      name: { type: 'string', example: 'Savannah Grill' },
                      address: { type: 'string', example: '123 Main Street, Nairobi' },
                      phone_number: { type: 'string', example: '+254712345678' },
                      email: { type: 'string', example: 'info@savannahgrill.co.ke' },
                      description: { type: 'string', example: 'Fine dining restaurant with local cuisine' },
                      opening_hours: { type: 'string', example: '09:00-22:00' },
                      created_at: { type: 'string', format: 'date-time' },
                      updated_at: { type: 'string', format: 'date-time' }
                    }
                  }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ['Restaurants'],
        summary: 'Create a new restaurant',
        description: 'Create a new restaurant (Admin only)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          description: 'Restaurant data',
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Savannah Grill' },
                  address: { type: 'string', example: '123 Main Street, Nairobi' },
                  phone_number: { type: 'string', example: '+254712345678' },
                  email: { type: 'string', format: 'email', example: 'info@savannahgrill.co.ke' },
                  description: { type: 'string', example: 'Fine dining restaurant with local cuisine' },
                  opening_hours: { type: 'string', example: '09:00-22:00' }
                },
                required: ['name', 'address', 'phone_number']
              }
            }
          }
        },
        responses: {
          '201': { description: 'Restaurant created successfully' },
          '400': { description: 'Invalid input data' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden - Admin access required' }
        }
      }
    },
    '/api/restaurants/{restaurant_id}': {
      get: {
        tags: ['Restaurants'],
        summary: 'Get restaurant by ID',
        description: 'Retrieve a specific restaurant by ID with menu categories',
        parameters: [
          {
            name: 'restaurant_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'Restaurant ID'
          }
        ],
        responses: {
          '200': {
            description: 'Restaurant details with categories',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    restaurant_id: { type: 'integer', example: 1 },
                    name: { type: 'string', example: 'Savannah Grill' },
                    address: { type: 'string', example: '123 Main Street, Nairobi' },
                    phone_number: { type: 'string', example: '+254712345678' },
                    email: { type: 'string', example: 'info@savannahgrill.co.ke' },
                    description: { type: 'string', example: 'Fine dining restaurant with local cuisine' },
                    opening_hours: { type: 'string', example: '09:00-22:00' },
                    created_at: { type: 'string', format: 'date-time' },
                    categories: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          category_id: { type: 'integer', example: 1 },
                          name: { type: 'string', example: 'Appetizers' }
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          '404': { description: 'Restaurant not found' }
        }
      },
      put: {
        tags: ['Restaurants'],
        summary: 'Update restaurant',
        description: 'Update restaurant information (Admin only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'restaurant_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'Restaurant ID'
          }
        ],
        requestBody: {
          description: 'Restaurant data to update',
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Savannah Grill' },
                  address: { type: 'string', example: '123 Main Street, Nairobi' },
                  phone_number: { type: 'string', example: '+254712345678' },
                  email: { type: 'string', format: 'email', example: 'info@savannahgrill.co.ke' },
                  description: { type: 'string', example: 'Fine dining restaurant with local cuisine' },
                  opening_hours: { type: 'string', example: '09:00-22:00' }
                }
              }
            }
          }
        },
        responses: {
          '200': { description: 'Restaurant updated successfully' },
          '400': { description: 'Invalid input data' },
          '404': { description: 'Restaurant not found' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden' }
        }
      },
      delete: {
        tags: ['Restaurants'],
        summary: 'Delete restaurant',
        description: 'Delete a restaurant (Admin only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'restaurant_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'Restaurant ID'
          }
        ],
        responses: {
          '200': { description: 'Restaurant deleted successfully' },
          '404': { description: 'Restaurant not found' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden - Admin access required' }
        }
      }
    },

    // ==================== CATEGORY ROUTES ====================
    '/api/categories': {
      get: {
        tags: ['Categories'],
        summary: 'Get all categories',
        description: 'Retrieve a list of all menu categories, optionally filtered by restaurant',
        parameters: [
          {
            name: 'restaurant_id',
            in: 'query',
            schema: { type: 'integer', example: 1 },
            description: 'Filter categories by restaurant ID'
          }
        ],
        responses: {
          '200': {
            description: 'A list of categories',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      category_id: { type: 'integer', example: 1 },
                      name: { type: 'string', example: 'Appetizers' },
                      description: { type: 'string', example: 'Light dishes to start your meal' },
                      restaurant_id: { type: 'integer', example: 1 },
                      restaurant_name: { type: 'string', example: 'Savannah Grill' },
                      created_at: { type: 'string', format: 'date-time' }
                    }
                  }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ['Categories'],
        summary: 'Create a new category',
        description: 'Create a new menu category (Admin/Staff only)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          description: 'Category data',
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Appetizers' },
                  description: { type: 'string', example: 'Light dishes to start your meal' },
                  restaurant_id: { type: 'integer', example: 1 }
                },
                required: ['name', 'restaurant_id']
              }
            }
          }
        },
        responses: {
          '201': { description: 'Category created successfully' },
          '400': { description: 'Invalid input data' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden' }
        }
      }
    },
    '/api/categories/{category_id}': {
      get: {
        tags: ['Categories'],
        summary: 'Get category by ID',
        description: 'Retrieve a specific category by ID with associated menu items',
        parameters: [
          {
            name: 'category_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'Category ID'
          }
        ],
        responses: {
          '200': {
            description: 'Category details with menu items',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    category_id: { type: 'integer', example: 1 },
                    name: { type: 'string', example: 'Appetizers' },
                    description: { type: 'string', example: 'Light dishes to start your meal' },
                    restaurant_id: { type: 'integer', example: 1 },
                    created_at: { type: 'string', format: 'date-time' },
                    menu_items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          item_id: { type: 'integer', example: 1 },
                          name: { type: 'string', example: 'Chicken Wings' },
                          price: { type: 'number', format: 'decimal', example: 850.00 },
                          is_available: { type: 'boolean', example: true }
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          '404': { description: 'Category not found' }
        }
      },
      put: {
        tags: ['Categories'],
        summary: 'Update category',
        description: 'Update category information (Admin/Staff only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'category_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'Category ID'
          }
        ],
        requestBody: {
          description: 'Category data to update',
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Appetizers' },
                  description: { type: 'string', example: 'Light dishes to start your meal' }
                }
              }
            }
          }
        },
        responses: {
          '200': { description: 'Category updated successfully' },
          '400': { description: 'Invalid input data' },
          '404': { description: 'Category not found' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden' }
        }
      },
      delete: {
        tags: ['Categories'],
        summary: 'Delete category',
        description: 'Delete a category (Admin/Staff only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'category_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'Category ID'
          }
        ],
        responses: {
          '200': { description: 'Category deleted successfully' },
          '404': { description: 'Category not found' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden' }
        }
      }
    },

    // ==================== MENU ITEM ROUTES ====================
    '/api/menu-items': {
      get: {
        tags: ['Menu Items'],
        summary: 'Get all menu items',
        description: 'Retrieve a list of all menu items with filtering and search options',
        parameters: [
          {
            name: 'restaurant_id',
            in: 'query',
            schema: { type: 'integer', example: 1 },
            description: 'Filter by restaurant ID'
          },
          {
            name: 'category_id',
            in: 'query',
            schema: { type: 'integer', example: 1 },
            description: 'Filter by category ID'
          },
          {
            name: 'search',
            in: 'query',
            schema: { type: 'string', example: 'chicken' },
            description: 'Search menu items by name or description'
          },
          {
            name: 'available_only',
            in: 'query',
            schema: { type: 'boolean', example: true },
            description: 'Show only available items'
          },
          {
            name: 'max_price',
            in: 'query',
            schema: { type: 'number', example: 1000 },
            description: 'Maximum price filter'
          }
        ],
        responses: {
          '200': {
            description: 'A list of menu items',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      item_id: { type: 'integer', example: 1 },
                      name: { type: 'string', example: 'Chicken Wings' },
                      description: { type: 'string', example: 'Crispy chicken wings with BBQ sauce' },
                      price: { type: 'number', format: 'decimal', example: 850.00 },
                      category_id: { type: 'integer', example: 1 },
                      category_name: { type: 'string', example: 'Appetizers' },
                      restaurant_id: { type: 'integer', example: 1 },
                      restaurant_name: { type: 'string', example: 'Savannah Grill' },
                      is_available: { type: 'boolean', example: true },
                      image_url: { type: 'string', example: 'https://example.com/wings.jpg' },
                      created_at: { type: 'string', format: 'date-time' }
                    }
                  }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ['Menu Items'],
        summary: 'Create a new menu item',
        description: 'Create a new menu item (Admin/Staff only)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          description: 'Menu item data',
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Chicken Wings' },
                  description: { type: 'string', example: 'Crispy chicken wings with BBQ sauce' },
                  price: { type: 'number', format: 'decimal', example: 850.00 },
                  category_id: { type: 'integer', example: 1 },
                  restaurant_id: { type: 'integer', example: 1 },
                  is_available: { type: 'boolean', example: true, default: true },
                  image_url: { type: 'string', example: 'https://example.com/wings.jpg' }
                },
                required: ['name', 'price', 'category_id', 'restaurant_id']
              }
            }
          }
        },
        responses: {
          '201': { description: 'Menu item created successfully' },
          '400': { description: 'Invalid input data' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden' }
        }
      }
    },
    '/api/menu-items/{item_id}': {
      get: {
        tags: ['Menu Items'],
        summary: 'Get menu item by ID',
        description: 'Retrieve a specific menu item by ID with detailed information',
        parameters: [
          {
            name: 'item_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'Menu item ID'
          }
        ],
        responses: {
          '200': {
            description: 'Menu item details',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    item_id: { type: 'integer', example: 1 },
                    name: { type: 'string', example: 'Chicken Wings' },
                    description: { type: 'string', example: 'Crispy chicken wings with BBQ sauce' },
                    price: { type: 'number', format: 'decimal', example: 850.00 },
                    category_id: { type: 'integer', example: 1 },
                    category_name: { type: 'string', example: 'Appetizers' },
                    restaurant_id: { type: 'integer', example: 1 },
                    restaurant_name: { type: 'string', example: 'Savannah Grill' },
                    is_available: { type: 'boolean', example: true },
                    image_url: { type: 'string', example: 'https://example.com/wings.jpg' },
                    created_at: { type: 'string', format: 'date-time' },
                    updated_at: { type: 'string', format: 'date-time' }
                  }
                }
              }
            }
          },
          '404': { description: 'Menu item not found' }
        }
      },
      put: {
        tags: ['Menu Items'],
        summary: 'Update menu item',
        description: 'Update menu item information (Admin/Staff only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'item_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'Menu item ID'
          }
        ],
        requestBody: {
          description: 'Menu item data to update',
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Chicken Wings' },
                  description: { type: 'string', example: 'Crispy chicken wings with BBQ sauce' },
                  price: { type: 'number', format: 'decimal', example: 850.00 },
                  is_available: { type: 'boolean', example: true },
                  image_url: { type: 'string', example: 'https://example.com/wings.jpg' }
                }
              }
            }
          }
        },
        responses: {
          '200': { description: 'Menu item updated successfully' },
          '400': { description: 'Invalid input data' },
          '404': { description: 'Menu item not found' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden' }
        }
      },
      delete: {
        tags: ['Menu Items'],
        summary: 'Delete menu item',
        description: 'Delete a menu item (Admin/Staff only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'item_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'Menu item ID'
          }
        ],
        responses: {
          '200': { description: 'Menu item deleted successfully' },
          '404': { description: 'Menu item not found' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden' }
        }
      }
    },

    // ==================== ORDER ROUTES ====================
    '/api/orders': {
      get: {
        tags: ['Orders'],
        summary: 'Get all orders',
        description: 'Retrieve a list of orders (Admin/Staff see all, Customers see their own)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'status',
            in: 'query',
            schema: {
              type: 'string',
              enum: ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'],
              example: 'pending'
            },
            description: 'Filter by order status'
          },
          {
            name: 'restaurant_id',
            in: 'query',
            schema: { type: 'integer', example: 1 },
            description: 'Filter by restaurant ID'
          },
          {
            name: 'order_type',
            in: 'query',
            schema: {
              type: 'string',
              enum: ['dine-in', 'takeaway', 'delivery'],
              example: 'dine-in'
            },
            description: 'Filter by order type'
          },
          {
            name: 'date_from',
            in: 'query',
            schema: { type: 'string', format: 'date', example: '2024-01-01' },
            description: 'Filter orders from this date'
          },
          {
            name: 'date_to',
            in: 'query',
            schema: { type: 'string', format: 'date', example: '2024-12-31' },
            description: 'Filter orders to this date'
          }
        ],
        responses: {
          '200': {
            description: 'A list of orders',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      order_id: { type: 'integer', example: 1 },
                      user_id: { type: 'integer', example: 123 },
                      user_name: { type: 'string', example: 'John Doe' },
                      restaurant_id: { type: 'integer', example: 1 },
                      restaurant_name: { type: 'string', example: 'Savannah Grill' },
                      status: {
                        type: 'string',
                        enum: ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'],
                        example: 'pending'
                      },
                      order_type: {
                        type: 'string',
                        enum: ['dine-in', 'takeaway', 'delivery'],
                        example: 'dine-in'
                      },
                      total_amount: { type: 'number', format: 'decimal', example: 2550.00 },
                      delivery_address: { type: 'string', example: '456 Oak Avenue, Nairobi' },
                      special_instructions: { type: 'string', example: 'Extra spicy please' },
                      created_at: { type: 'string', format: 'date-time' },
                      updated_at: { type: 'string', format: 'date-time' }
                    }
                  }
                }
              }
            }
          },
          '401': { description: 'Unauthorized' }
        }
      },
      post: {
        tags: ['Orders'],
        summary: 'Create a new order',
        description: 'Place a new order with menu items',
        security: [{ bearerAuth: [] }],
        requestBody: {
          description: 'Order data with items',
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  restaurant_id: { type: 'integer', example: 1 },
                  order_type: {
                    type: 'string',
                    enum: ['dine-in', 'takeaway', 'delivery'],
                    example: 'dine-in'
                  },
                  delivery_address: {
                    type: 'string',
                    example: '456 Oak Avenue, Nairobi',
                    description: 'Required for delivery orders'
                  },
                  special_instructions: {
                    type: 'string',
                    example: 'Extra spicy please'
                  },
                  items: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        item_id: { type: 'integer', example: 1 },
                        quantity: { type: 'integer', example: 2, minimum: 1 },
                        special_requests: { type: 'string', example: 'No onions' }
                      },
                      required: ['item_id', 'quantity']
                    },
                    minItems: 1
                  }
                },
                required: ['restaurant_id', 'order_type', 'items']
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'Order created successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string', example: 'Order created successfully' },
                    order_id: { type: 'integer', example: 123 },
                    total_amount: { type: 'number', format: 'decimal', example: 2550.00 }
                  }
                }
              }
            }
          },
          '400': { description: 'Invalid input data or unavailable items' },
          '401': { description: 'Unauthorized' }
        }
      }
    },
    '/api/orders/{order_id}': {
      get: {
        tags: ['Orders'],
        summary: 'Get order by ID',
        description: 'Retrieve a specific order by ID with complete details and items',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'order_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'Order ID'
          }
        ],
        responses: {
          '200': {
            description: 'Order details with items',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    order_id: { type: 'integer', example: 1 },
                    user_id: { type: 'integer', example: 123 },
                    user_name: { type: 'string', example: 'John Doe' },
                    restaurant_id: { type: 'integer', example: 1 },
                    restaurant_name: { type: 'string', example: 'Savannah Grill' },
                    status: { type: 'string', example: 'pending' },
                    order_type: { type: 'string', example: 'dine-in' },
                    total_amount: { type: 'number', format: 'decimal', example: 2550.00 },
                    delivery_address: { type: 'string', example: '456 Oak Avenue, Nairobi' },
                    special_instructions: { type: 'string', example: 'Extra spicy please' },
                    created_at: { type: 'string', format: 'date-time' },
                    updated_at: { type: 'string', format: 'date-time' },
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          order_item_id: { type: 'integer', example: 1 },
                          item_id: { type: 'integer', example: 1 },
                          item_name: { type: 'string', example: 'Chicken Wings' },
                          quantity: { type: 'integer', example: 2 },
                          unit_price: { type: 'number', format: 'decimal', example: 850.00 },
                          total_price: { type: 'number', format: 'decimal', example: 1700.00 },
                          special_requests: { type: 'string', example: 'No onions' }
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          '404': { description: 'Order not found' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden - Not your order' }
        }
      },
      put: {
        tags: ['Orders'],
        summary: 'Update order status',
        description: 'Update order status (Staff/Admin only)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'order_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'Order ID'
          }
        ],
        requestBody: {
          description: 'Order status update',
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  status: {
                    type: 'string',
                    enum: ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'],
                    example: 'confirmed'
                  }
                },
                required: ['status']
              }
            }
          }
        },
        responses: {
          '200': { description: 'Order status updated successfully' },
          '400': { description: 'Invalid status transition' },
          '404': { description: 'Order not found' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden' }
        }
      },
      delete: {
        tags: ['Orders'],
        summary: 'Cancel order',
        description: 'Cancel an order (Customer can cancel if pending, Staff/Admin can cancel anytime)',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'order_id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'Order ID'
          }
        ],
        responses: {
          '200': { description: 'Order cancelled successfully' },
          '400': { description: 'Cannot cancel order in current status' },
          '404': { description: 'Order not found' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden - Cannot cancel this order' }
        }
      }
    }
  }
}

const app = new Hono();

// Serve the OpenAPI document
app.get('/doc', (c) => c.json(openApiDoc))

// Use the middleware to serve Swagger UI at /api/docs
app.get('/api/docs', swaggerUI({ url: '/doc' }))

//cors middleware
app.use('*', cors())

//prometheus middleware
const { printMetrics, registerMetrics } = prometheus()

app.use('*', registerMetrics); //prometheus to monitor metrics
app.get('/metrics', printMetrics); //endpoint to expose metrics

// Apply logger middleware
app.use('*', logger()); //logs request and response to the console

// Apply rate limiter middleware
app.use(limiter);

// Root endpoint
//default routes
app.get('/', async (c: Context) => {
  try {
    let html = await readFile('./index.html', 'utf-8');
    return c.html(html);
  } catch (err: any) {
    return c.text(err.message, 500);
  }
});



// 404 handler
app.notFound((c: Context) => {
  return c.json({
    success: false,
    message: 'Route not found',
    path: c.req.path,
    method: c.req.method,
    suggestion: 'Check the API documentation at /api/docs for available endpoints'
  }, 404);
});

// Mount API routes
app.route("api/", authRoutes);
app.route("api/", userRoutes);
app.route("api/", restaurantRoutes);
app.route("api/", categoryRoutes);
app.route("api/", menuItemRoutes);
app.route("api/", ordersRoutes);
app.route("api/", orderItemRoutes);
app.route("api/",dataRoutes)

const port = Number(process.env.PORT) || 4000;

// Establish DB connection and then start the server
initDatabaseConnection()
  .then(() => {
    // Start the server only after DB connection is established
    serve({
      fetch: app.fetch,
      port
    }, (info) => {
      console.log(`🚀 Server is running on http://localhost:${info.port}`);
      console.log(`📖 API Documentation available at http://localhost:${info.port}/api/docs`);
      console.log(`📊 Metrics available at http://localhost:${info.port}/metrics`);
    })
  }).catch((error) => {
    console.error('Failed to initialize database connection:', error);
  });