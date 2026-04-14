// ===================================
// INTERFACES DEMO
// ===================================

console.log("=== Interfaces Demo ===\n");

/*
INTERFACES define the shape of objects.
They are like contracts that specify what properties and methods an object must have.

SYNTAX: interface InterfaceName { ... }

KEY FEATURES:
- Define object structure
- Optional properties
- Readonly properties
- Method signatures
- Can be extended
- Can be implemented by classes
*/

// ===================================
// 1. BASIC INTERFACES
// ===================================

console.log("1. BASIC INTERFACES:");

// Simple interface for a person
interface Person {
    name: string;
    age: number;
    email: string;
}

const person1: Person = {
    name: "Alice Johnson",
    age: 28,
    email: "alice@example.com"
};

const person2: Person = {
    name: "Bob Smith",
    age: 32,
    email: "bob@example.com"
};

console.log("Person 1:", person1);
console.log("Person 2:", person2);

// ===================================
// 2. OPTIONAL PROPERTIES
// ===================================

console.log("\n2. OPTIONAL PROPERTIES:");

interface User {
    id: number;
    name: string;
    email: string;
    age?: number;          // Optional property
    phone?: string;        // Optional property
    isActive?: boolean;    // Optional property
}

const user1: User = {
    id: 1,
    name: "Charlie Brown",
    email: "charlie@example.com"
    // age, phone, and isActive are optional
};

const user2: User = {
    id: 2,
    name: "Diana Prince",
    email: "diana@example.com",
    age: 30,
    phone: "+1-234-567-8900",
    isActive: true
};

console.log("User 1 (minimal):", user1);
console.log("User 2 (complete):", user2);

// ===================================
// 3. READONLY PROPERTIES
// ===================================

console.log("\n3. READONLY PROPERTIES:");

interface Product {
    readonly id: string;        // Cannot be changed after creation
    readonly createdAt: Date;   // Cannot be changed after creation
    name: string;
    price: number;
    description?: string;
}

const product: Product = {
    id: "PROD-001",
    createdAt: new Date(),
    name: "Wireless Headphones",
    price: 199.99,
    description: "High-quality wireless headphones"
};

console.log("Product:", product);

// Try to modify readonly property (this would cause an error)
// product.id = "PROD-002"; // ❌ Error: Cannot assign to 'id' because it is a read-only property

// But we can modify non-readonly properties
product.price = 179.99;
console.log("Updated product price:", product.price);




// ===================================
// 8. INTERFACE vs TYPE ALIAS
// ===================================

console.log("\n8. INTERFACE vs TYPE ALIAS:");

// Interface approach
interface UserInterface {
    id: number;
    name: string;
    email: string;
}

// Type alias approach  
type UserType = {
    id: number;
    name: string;
    email: string;
};

// Both work similarly for object shapes
const userFromInterface: UserInterface = {
    id: 1,
    name: "Alice",
    email: "alice@example.com"
};

const userFromType: UserType = {
    id: 2,
    name: "Bob",
    email: "bob@example.com"
};

console.log("User from interface:", userFromInterface);
console.log("User from type:", userFromType);

/*
KEY DIFFERENCES:
- Interfaces can be extended and implemented
- Interfaces can be merged (declaration merging)
- Type aliases can represent unions, primitives, and more complex types
- Type aliases are more flexible for complex type operations
*/


// ===================================
// 10. PRACTICAL EXAMPLES
// ===================================

console.log("\n10. PRACTICAL EXAMPLES:");

// E-commerce interfaces
interface Category {
    id: number;
    name: string;
    description?: string;
    parentId?: number;
}

interface ProductDetails extends Product {
    category: Category;
    images: string[];
    reviews: Review[];
    averageRating: number;
}

interface Review {
    id: number;
    userId: number;
    productId: string;
    rating: number;
    comment: string;
    createdAt: Date;
}

interface Order {
    id: string;
    userId: number;
    items: OrderItem[];
    total: number;
    status: OrderStatus;
    shippingAddress: Address;
    createdAt: Date;
}

interface OrderItem {
    productId: string;
    quantity: number;
    price: number;
}

interface Address {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
}

type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

// Example usage
const category: Category = {
    id: 1,
    name: "Electronics",
    description: "Electronic devices and accessories"
};

const review: Review = {
    id: 1,
    userId: 123,
    productId: "PROD-001",
    rating: 5,
    comment: "Excellent product!",
    createdAt: new Date()
};

const address: Address = {
    street: "123 Main St",
    city: "San Francisco",
    state: "CA",
    zipCode: "94105",
    country: "USA"
};

console.log("Category:", category);
console.log("Review:", review);
console.log("Address:", address);

// ===================================
// 11. BEST PRACTICES
// ===================================

/*
✅ INTERFACE BEST PRACTICES:

1. Use PascalCase for interface names
   interface UserAccount { ... }

2. Use descriptive names
   interface DatabaseConnection { ... }  // Good
   interface Data { ... }                // Too generic

3. Prefer interfaces for object shapes
   interface User { ... }

4. Use optional properties when appropriate
   interface Config {
     required: string;
     optional?: string;
   }

5. Use readonly for immutable properties
   interface Product {
     readonly id: string;
     name: string;
   }

6. Extend interfaces for related types
   interface Animal { ... }
   interface Dog extends Animal { ... }

7. Use generic interfaces for reusable patterns
   interface Repository<T> { ... }

❌ AVOID:

1. Empty interfaces
   interface EmptyInterface { }  // Not useful

2. Overly complex inheritance chains
   interface A extends B extends C extends D { }  // Too complex

3. Mixing concerns in a single interface
   interface UserAndProductAndOrder { }  // Do separate interfaces
*/

export { };