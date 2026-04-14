# TypeScript Types, Aliases, Interfaces, Union & Intersection

A comprehensive guide to TypeScript's type system including special types, type aliases, interfaces, union types, intersection types, and advanced concepts.

## 🎯 Learning Objectives

By the end of this module, you will understand:

- **Special TypeScript Types**: `any`, `unknown`, `void`, `null`, `undefined`
- **Type Aliases**: Creating custom type names for reusability
- **Interfaces**: Defining object shapes and contracts
- **Union Types**: Using multiple possible types with `|`
- **Intersection Types**: Combining types with `&`
- **Advanced Concepts**: Generics, conditional types, mapped types, and utility types

## 📁 File Structure

```
src/
├── index.ts               # Main demo with overview of all concepts
├── 1-special-types.ts     # Special TypeScript types
├── 2-type-aliases.ts      # Type aliases and custom types
├── 3-interfaces.ts        # Interfaces and object shapes
├── 4-union-types.ts       # Union types (type1 | type2)
├── 5-intersection-types.ts # Intersection types (type1 & type2)
└── 6-advanced-concepts.ts # Advanced TypeScript features
```

## 🚀 Getting Started

1. **Install dependencies:**

   ```bash
   pnpm install
   ```
2. **Run the main demo:**

   ```bash
   pnpm run dev
   ```
3. **Run specific demos:**

   ```bash
   # Modify package.json scripts or run tsx directly
   npx tsx src/1-special-types.ts
   npx tsx src/2-type-aliases.ts
   # ... etc
   ```

## 📚 Concepts Overview

### 1. Special Types

TypeScript provides several special types for different scenarios:

```typescript
// any - disables type checking (use sparingly!)
let anyValue: any = "can be anything";

// unknown - safer alternative to any
let unknownValue: unknown = "must check type before use";

// never - for impossible values
function throwError(): never {
    throw new Error("This never returns");
}

// void - for functions that don't return values
function logMessage(): void {
    console.log("No return value");
}

// null and undefined
let nullable: string | null = null;
let optional: string | undefined = undefined;
```

### 2. Type Aliases

Create custom names for types to improve readability and reusability:

```typescript
// Basic type aliases
type UserID = number;
type Status = "active" | "inactive" | "pending";

// Object type aliases
type User = {
    id: UserID;
    name: string;
    email: string;
    status: Status;
};

// Function type aliases
type EventHandler = (event: Event) => void;
type Calculator = (a: number, b: number) => number;
```

### 3. Interfaces

Define the shape of objects and contracts:

```typescript
// Basic interface
interface Person {
    name: string;
    age: number;
    email?: string; // optional property
}

// Interface inheritance
interface Employee extends Person {
    employeeId: number;
    department: string;
}

// Method signatures
interface Calculator {
    add(a: number, b: number): number;
    subtract(a: number, b: number): number;
}
```

### 4. Union Types

Allow values to be one of several types using `|`:

```typescript
// Basic union
type StringOrNumber = string | number;

// Literal union
type Theme = "light" | "dark" | "auto";

// Object union with discriminated unions
type Animal = 
    | { type: "dog"; breed: string }
    | { type: "cat"; indoor: boolean }
    | { type: "bird"; canFly: boolean };

// Type guards for safe usage
function processValue(value: StringOrNumber): string {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    return value.toString();
}
```

### 5. Intersection Types

Combine multiple types into one using `&`:

```typescript
// Basic intersection
type Name = { name: string };
type Age = { age: number };
type Person = Name & Age; // Must have both name and age

// Mixin pattern
type Flyable = { fly(): void };
type Swimmable = { swim(): void };
type Duck = Flyable & Swimmable; // Can both fly and swim

// Complex intersections
type BaseEntity = {
    id: string;
    createdAt: Date;
};

type User = BaseEntity & {
    name: string;
    email: string;
};
```

### 6. Advanced Concepts

#### Generics

```typescript
// Generic function
function identity<T>(arg: T): T {
    return arg;
}

// Generic interface
interface Container<T> {
    value: T;
    getValue(): T;
}
```

#### Utility Types

```typescript
type User = {
    id: number;
    name: string;
    email: string;
    age: number;
};

type PartialUser = Partial<User>;      // All properties optional
type UserEmail = Pick<User, "name" | "email">; // Only name and email
type UserWithoutId = Omit<User, "id">; // All except id
```

#### Conditional Types

```typescript
type IsString<T> = T extends string ? true : false;
type NonNullable<T> = T extends null | undefined ? never : T;
```

## 🔄 Practical Examples

### E-commerce System

```typescript
// Type aliases for IDs
type ProductID = string;
type OrderID = string;

// Status unions
type OrderStatus = "pending" | "processing" | "shipped" | "delivered";

// Base interface
interface BaseEntity {
    readonly id: string;
    createdAt: Date;
    updatedAt: Date;
}

// Product interface
interface Product extends BaseEntity {
    id: ProductID;
    name: string;
    price: number;
    category: string;
}

// Customer intersection type
type Customer = BaseEntity & {
    name: string;
    email: string;
    address: string;
};

// API response union
type ApiResponse<T> = 
    | { success: true; data: T }
    | { success: false; error: string };
```

### Type Guards and Narrowing

```typescript
function handleApiResponse<T>(response: ApiResponse<T>): T | null {
    if (response.success) {
        // TypeScript knows this is the success case
        return response.data;
    } else {
        // TypeScript knows this is the error case
        console.error(response.error);
        return null;
    }
}
```

## 🎯 When to Use What

### Type Aliases vs Interfaces

**Use Type Aliases for:**

- Union types: `type Status = "loading" | "success" | "error"`
- Primitive aliases: `type UserID = number`
- Complex type operations: `type Keys = keyof SomeType`
- Function types: `type Handler = (event: Event) => void`

**Use Interfaces for:**

- Object shapes: `interface User { name: string; age: number }`
- Class contracts: Classes can implement interfaces
- Extending/inheritance: `interface Admin extends User`
- Declaration merging: Adding properties to existing interfaces

### Union vs Intersection

**Union Types (`|`)** - "OR" relationship:

```typescript
type StringOrNumber = string | number; // Can be string OR number
```

**Intersection Types (`&`)** - "AND" relationship:

```typescript
type PersonWithId = Person & { id: number }; // Must have Person properties AND id
```

## 💡 Best Practices

### ✅ Do

- Use specific types instead of `any`
- Prefer `unknown` over `any` when type is truly unknown
- Use type guards with union types
- Create meaningful type aliases
- Use interfaces for object shapes
- Combine types for composition patterns
- Use utility types for transformations

### ❌ Avoid

- Overusing `any` type
- Creating overly complex type hierarchies
- Mixing too many concerns in one type
- Using intersection for incompatible types
- Generic names like `Data` or `Info`

## 🔧 Common Patterns

### Repository Pattern

```typescript
interface Repository<T> {
    findById(id: string): Promise<T | null>;
    findAll(): Promise<T[]>;
    create(item: Omit<T, 'id'>): Promise<T>;
    update(id: string, updates: Partial<T>): Promise<T>;
    delete(id: string): Promise<boolean>;
}
```

### State Management

```typescript
type LoadingState = { status: "loading" };
type SuccessState<T> = { status: "success"; data: T };
type ErrorState = { status: "error"; error: string };

type AsyncState<T> = LoadingState | SuccessState<T> | ErrorState;
```

### Event System

```typescript
type EventMap = {
    click: { x: number; y: number };
    keypress: { key: string };
    resize: { width: number; height: number };
};

type EventHandler<K extends keyof EventMap> = (event: EventMap[K]) => void;
```

## 🎓 Exercises

### Beginner

1. Create type aliases for a simple blog system (PostID, AuthorID, etc.)
2. Define interfaces for User, Post, and Comment
3. Create union types for post status and user roles
4. Use intersection types to combine user info with permissions

### Intermediate

5. Build a type-safe API client using generics
6. Create utility types for form validation
7. Implement discriminated unions for different product types
8. Use conditional types for type transformations

### Advanced

9. Build a type-safe event emitter system
10. Create mapped types for form field validation
11. Implement a type-safe router with path parameters
12. Build a query builder with type-safe methods

## 📖 Additional Resources

- [TypeScript Handbook - Basic Types](https://www.typescriptlang.org/docs/handbook/basic-types.html)
- [TypeScript Handbook - Advanced Types](https://www.typescriptlang.org/docs/handbook/advanced-types.html)
- [TypeScript Handbook - Generics](https://www.typescriptlang.org/docs/handbook/generics.html)
- [TypeScript Handbook - Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
- [Type Challenges](https://github.com/type-challenges/type-challenges) - Practice TypeScript types

## 🎉 Next Steps

After mastering these concepts:

1. Learn about TypeScript decorators
2. Explore advanced generic patterns
3. Study TypeScript compiler API
4. Practice with real-world TypeScript projects
5. Learn about TypeScript performance optimization

---

Happy learning! 🚀 Remember: TypeScript's type system is designed to help you write safer, more maintainable code. Start simple and gradually work your way up to more advanced patterns.
