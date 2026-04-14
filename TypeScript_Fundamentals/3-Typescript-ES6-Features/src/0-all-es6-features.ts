// ===================================
// 1. LET, CONST, and VAR - Variable Declarations
// ===================================

console.log("=== 1. Variable Declarations ===");

// var - function scoped (old way, avoid in modern code)
var oldVariable = "I'm function scoped";

// let - block scoped, can be reassigned
let userName = "Alice";
userName = "Bob"; // ✅ This is allowed

// const - block scoped, cannot be reassigned
const apiUrl = "https://api.example.com";
// apiUrl = "new url"; // ❌ This would cause an error

// Demonstrating block scope
function demonstrateScope() {
    if (true) {
        var varVariable = "I'm function scoped";
        let letVariable = "I'm block scoped";
        const constVariable = "I'm also block scoped";
    }

    console.log(varVariable); // ✅ Works - var is function scoped
    // console.log(letVariable); // ❌ Error - let is block scoped
    // console.log(constVariable); // ❌ Error - const is block scoped
}

demonstrateScope();




// ===================================
// 2. Arrow Functions
// ===================================

console.log("\n=== 2. Arrow Functions ===");

// Traditional function
function traditionalAdd(a: number, b: number): number {
    return a + b;
}

// Arrow function - concise syntax
const arrowAdd = (a: number, b: number): number => a + b;

// Arrow function with block body
const arrowAddVerbose = (a: number, b: number): number => {
    const result = a + b;
    return result;
};

// Single parameter arrow function (parentheses optional)
const double = (x: number): number => x * 2;

// No parameters
const sayHello = (): string => "Hello, World!";

console.log("Traditional function:", traditionalAdd(5, 3));
console.log("Arrow function:", arrowAdd(5, 3));
console.log("Double function:", double(4));
console.log("Say hello:", sayHello());



// ===================================
// 3. Template Literals
// ===================================

console.log("\n=== 3. Template Literals ===");

const firstName = "John";
const lastName = "Doe";
const userAge = 25;

// Old way with concatenation
const oldMessage = "Hello, my name is " + firstName + " " + lastName + " and I'm " + userAge + " years old.";

// New way with template literals
const newMessage = `Hello, my name is ${firstName} ${lastName} and I'm ${userAge} years old.`;

console.log("Old way:", oldMessage);
console.log("New way:", newMessage);

// Multi-line strings
const poem = `
    Roses are red,
    Violets are blue,
    Template literals
    Make coding easier too!
`;

console.log("Multi-line string:", poem);

// Expressions in template literals
const mathResult = `5 + 3 = ${5 + 3}`;
console.log("Math in template:", mathResult);




// ===================================
// 4. Destructuring
// ===================================

console.log("\n=== 4. Destructuring ===");

// Array destructuring
const colors = ["red", "green", "blue"];
const [primary, secondary, tertiary] = colors;

console.log("Primary color:", primary);
console.log("Secondary color:", secondary);
console.log("Tertiary color:", tertiary);

// Object destructuring
const person = {
    name: "Jane Smith",
    email: "jane@example.com",
    age: 30,
    city: "New York"
};

const { name, email, age } = person;
console.log("Name:", name);
console.log("Email:", email);
console.log("Age:", age);

// Destructuring with different variable names
const { name: personName, city: location } = person;
console.log("Person name:", personName);
console.log("Location:", location);




// ===================================
// 5. Default Parameters
// ===================================

console.log("\n=== 5. Default Parameters ===");

// Function with default parameters
function greetUser(name: string = "Guest", greeting: string = "Hello"): string {
    return `${greeting}, ${name}!`;
}

console.log("Default greeting:", greetUser());
console.log("Custom name:", greetUser("Alice"));
console.log("Custom greeting:", greetUser("Bob", "Hi"));

// Arrow function with default parameters
const calculateArea = (length: number = 1, width: number = 1): number => {
    return length * width;
};

console.log("Default rectangle area:", calculateArea());
console.log("Square area:", calculateArea(5));
console.log("Custom rectangle area:", calculateArea(4, 6));




// ===================================
// 6. Spread Operator
// ===================================

console.log("\n=== 6. Spread Operator ===");

// Spread with arrays
const fruits = ["apple", "banana"];
const vegetables = ["carrot", "lettuce"];
const food = [...fruits, ...vegetables];

console.log("Fruits:", fruits);
console.log("Vegetables:", vegetables);
console.log("Combined food:", food);

// Spread for copying arrays
const originalNumbers = [1, 2, 3];
const copiedNumbers = [...originalNumbers];
copiedNumbers.push(4);

console.log("Original numbers:", originalNumbers);
console.log("Copied numbers:", copiedNumbers);

// Spread with objects
const basicInfo = {
    name: "Alice",
    age: 28
};

const contactInfo = {
    email: "alice@example.com",
    phone: "123-456-7890"
};

const completeProfile = {
    ...basicInfo,
    ...contactInfo,
    city: "Boston" // Adding new property
};

console.log("Basic info:", basicInfo);
console.log("Contact info:", contactInfo);
console.log("Complete profile:", completeProfile);



// ===================================
// 7. Practical Example - User Management
// ===================================

console.log("\n=== 7. Practical Example ===");

interface User {
    id: number;
    name: string;
    email: string;
    isActive?: boolean;
}

// Using multiple ES6 features together
const createUser = (name: string, email: string, isActive: boolean = true): User => {
    const id = Math.floor(Math.random() * 1000);

    return { id, name, email, isActive };
};

const users: User[] = [
    createUser("John Doe", "john@example.com"),
    createUser("Jane Smith", "jane@example.com", false),
    createUser("Bob Johnson", "bob@example.com")
];

// Using destructuring and template literals
users.forEach(({ name, email, isActive }) => {
    const status = isActive ? "Active" : "Inactive";
    console.log(`User: ${name} (${email}) - Status: ${status}`);
});

// Using spread to add new user
const newUser = createUser("Alice Brown", "alice@example.com");
const allUsers = [...users, newUser];

console.log(`Total users: ${allUsers.length}`);
