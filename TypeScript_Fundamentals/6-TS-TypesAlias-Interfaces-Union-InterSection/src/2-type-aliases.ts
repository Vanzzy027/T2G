// ===================================
// TYPE ALIASES DEMO
// ===================================
export const typeAlias=()=>{
console.log("=== Type Aliases Demo ===\n");

/*
TYPE ALIASES allow you to create custom names for types.
Think of them as "nicknames" for complex types.

SYNTAX: type AliasName = ExistingType;

BENEFITS:
- Make complex types readable
- Reuse types across your code
- Create meaningful names for types
*/

// ===================================
// 1. BASIC TYPE ALIASES
// ===================================

console.log("1. BASIC TYPE ALIASES:");

// Simple type aliases
type UserID = number;
type Username = string;
type IsActive = boolean;

let userId: UserID = 12345;
let username: Username = "john_doe";
let isActive: IsActive = true;

console.log("User ID:", userId);
console.log("Username:", username);
console.log("Is Active:", isActive);

// ===================================
// 2. OBJECT TYPE ALIASES
// ===================================

console.log("\n2. OBJECT TYPE ALIASES:");

// Creating a type alias for user object
type User = {
    id: number;
    name: string;
    email: string;
    age: number;
    isActive: boolean;
};

const user1: User = {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    age: 28,
    isActive: true
};

const user2: User = {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    age: 32,
    isActive: false
};

console.log("User 1:", user1);
console.log("User 2:", user2);



// ===================================
// 3. ARRAY TYPE ALIASES
// ===================================

console.log("\n3. ARRAY TYPE ALIASES:");

type NumberList = number[];
type StringList = string[];
type UserList = User[];

// Alternative syntax
type ProductList = Array<{
    id: number;
    name: string;
    price: number;
}>;

const scores: NumberList = [85, 92, 78, 96, 88];
const colors: StringList = ["red", "green", "blue"];
const users: UserList = [user1, user2];

const products: ProductList = [
    { id: 1, name: "Laptop", price: 999.99 },
    { id: 2, name: "Mouse", price: 29.99 },
    { id: 3, name: "Keyboard", price: 79.99 }
];

console.log("Scores:", scores);
console.log("Colors:", colors);
console.log("Users count:", users.length);
console.log("Products:", products);

// ===================================
// 4. UNION TYPE ALIASES
// ===================================

console.log("\n4. UNION TYPE ALIASES:");

type Status = "loading" | "success" | "error" | "idle";
type Theme = "light" | "dark" | "auto";
type Size = "small" | "medium" | "large";

// Type alias for mixed types
type ID = string | number;
type StringOrNumber = string | number;
type MaybeString = string | null | undefined;

let currentStatus: Status = "loading";
let currentTheme: Theme = "dark";
let currentSize: Size = "medium";

let productId: ID = "PROD-123";
let userIdExample: ID = 12345;

console.log("Current status:", currentStatus);
console.log("Current theme:", currentTheme);
console.log("Current size:", currentSize);
console.log("Product ID:", productId);
console.log("User ID Example:", userIdExample);

// Function using union type alias
function processValue(value: StringOrNumber): string {
    if (typeof value === "string") {
        return `String value: ${value}`;
    }
    return `Number value: ${value}`;
}

console.log("Processing:", processValue("hello"));
console.log("Processing:", processValue(42));



// ===================================
// 7. NESTED TYPE ALIASES
// ===================================

console.log("\n7. NESTED TYPE ALIASES:");

type Address = {
    street: string;
    city: string;
    country: string;
    zipCode: string;
};

type Contact = {
    email: string;
    phone?: string;
    address: Address;
};

type Employee = {
    id: number;
    name: string;
    position: string;
    salary: number;
    contact: Contact;
    skills: string[];
};

const employee: Employee = {
    id: 1001,
    name: "Diana Prince",
    position: "Software Developer",
    salary: 85000,
    contact: {
        email: "diana@company.com",
        phone: "+1-234-567-8900",
        address: {
            street: "123 Tech Street",
            city: "San Francisco",
            country: "USA",
            zipCode: "94105"
        }
    },
    skills: ["TypeScript", "React", "Node.js", "MongoDB"]
};

console.log("Employee:", employee);
console.log("Employee location:", `${employee.contact.address.city}, ${employee.contact.address.country}`);
console.log("Employee skills:", employee.skills.join(", "));





};