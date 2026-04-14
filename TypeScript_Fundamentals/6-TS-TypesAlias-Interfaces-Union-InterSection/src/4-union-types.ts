// ===================================
// UNION TYPES DEMO
// ===================================

console.log("=== Union Types Demo ===\n");

/*
UNION TYPES allow a value to be one of several types.
They use the | (pipe) operator to separate possible types.

SYNTAX: type1 | type2 | type3

BENEFITS:
- Flexibility in accepting multiple types
- Type safety with type guards
- Useful for handling different data formats
- Common in API responses and user input
*/

// ===================================
// 1. BASIC UNION TYPES
// ===================================

console.log("1. BASIC UNION TYPES:");

// Simple union types
let id: string | number;
let isActive: boolean | string;

id = 123;        // ✅ number is allowed
console.log("ID as number:", id);

id = "USER-123"; // ✅ string is allowed
console.log("ID as string:", id);

isActive = true;       // ✅ boolean is allowed
console.log("Active as boolean:", isActive);

isActive = "pending";  // ✅ string is allowed
console.log("Active as string:", isActive);

// ===================================
// 2. UNION WITH LITERAL TYPES
// ===================================

console.log("\n2. UNION WITH LITERAL TYPES:");

type Status = "loading" | "success" | "error" | "idle";
type Theme = "light" | "dark" | "auto";
type Size = "small" | "medium" | "large" | "xl";

let currentStatus: Status = "loading";
let currentTheme: Theme = "dark";
let currentSize: Size = "medium";

console.log("Current status:", currentStatus);
console.log("Current theme:", currentTheme);
console.log("Current size:", currentSize);

// Function using literal union types
function setStatus(status: Status): void {
    currentStatus = status;
    console.log(`Status changed to: ${status}`);
}

setStatus("success");
setStatus("error");
// setStatus("invalid"); // ❌ Error: not assignable to type 'Status'




/*
✅ UNION TYPES BEST PRACTICES:

1. Use discriminated unions for complex objects
   type Shape = 
     | { type: "circle"; radius: number }
     | { type: "rectangle"; width: number; height: number };

2. Always use type guards
   if (typeof value === "string") { ... }
   if ("radius" in shape) { ... }

3. Prefer literal types for specific values
   type Status = "pending" | "complete" | "error";

4. Use unions for flexible APIs
   function process(input: string | number | object): void

5. Handle all cases in switch statements
   switch (animal.type) {
     case "bird": return ...;
     case "fish": return ...;
     default:
       const exhaustiveCheck: never = animal;
   }

❌ AVOID:

1. Too many union members (makes code complex)
   type TooMany = string | number | boolean | object | array | function;

2. Unions without type guards
   function process(value: string | number) {
     return value.toUpperCase(); // ❌ Error: might be number
   }

3. Confusing union combinations
   type Confusing = (string | number) & (boolean | object);

4. Overusing any in unions
   type Bad = any | string; // Just use any at this point
*/

export { };