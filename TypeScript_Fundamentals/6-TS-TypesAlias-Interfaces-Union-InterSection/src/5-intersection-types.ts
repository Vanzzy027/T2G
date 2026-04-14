// ===================================
// INTERSECTION TYPES DEMO
// ===================================

console.log("=== Intersection Types Demo ===\n");

/*
INTERSECTION TYPES combine multiple types into one.
They use the & (ampersand) operator to merge types.

SYNTAX: Type1 & Type2 & Type3

BENEFITS:
- Combine properties from multiple types
- Create new types by merging existing ones
- Useful for mixins and composition
- Ensures all properties from all types are present
*/

// ===================================
// 1. BASIC INTERSECTION TYPES
// ===================================

console.log("1. BASIC INTERSECTION TYPES:");

// Basic types to combine
type Name = {
    firstName: string;
    lastName: string;
};

type Age = {
    age: number;
};

type Email = {
    email: string;
};

// Intersection type combining all properties
type Person = Name & Age & Email;

const person: Person = {
    firstName: "Alice",
    lastName: "Johnson",
    age: 28,
    email: "alice@example.com"
};

console.log("Person:", person);
console.log("Full name:", `${person.firstName} ${person.lastName}`);

// ===================================
// 2. COMBINING INTERFACES
// ===================================

console.log("\n2. COMBINING INTERFACES:");

interface BasicInfo {
    id: number;
    name: string;
}

interface ContactInfo {
    email: string;
    phone?: string;
}

interface LocationInfo {
    address: string;
    city: string;
    country: string;
}

// Intersection of interfaces
type CompleteProfile = BasicInfo & ContactInfo & LocationInfo;

const userProfile: CompleteProfile = {
    id: 1,
    name: "Bob Smith",
    email: "bob@example.com",
    phone: "+1-234-567-8900",
    address: "123 Main St",
    city: "San Francisco",
    country: "USA"
};

console.log("Complete profile:", userProfile);


console.log("\n10. BEST PRACTICES:");

/*
✅ INTERSECTION TYPES BEST PRACTICES:

1. Use intersections for composition
   type Employee = Person & JobInfo & ContactInfo;

2. Combine small, focused types
   type BasicInfo = { name: string; id: number };
   type ContactInfo = { email: string; phone: string };

3. Use with generic types for reusability
   type WithId<T> = T & { id: number };

4. Create mixin patterns
   type Flyable = { fly(): void };
   type Swimmable = { swim(): void };
   type Duck = Flyable & Swimmable;

5. Combine with utility types
   type PartialUser = Partial<User> & { id: number };

❌ AVOID:

1. Overly complex intersections
   type Complex = A & B & C & D & E & F; // Too many

2. Conflicting properties
   type Conflict = { id: string } & { id: number }; // Never type

3. Intersecting incompatible types
   type Bad = string & number; // Results in never

4. Deep nesting
   type Deep = A & (B & (C & (D & E))); // Hard to read

REMEMBER:
- Intersection means ALL properties must be present
- Union means ONE of the types can be used
- Use intersections for "composition" patterns
- Use unions for "alternative" patterns
*/

export { };