// ===================================
// ADVANCED TYPESCRIPT CONCEPTS DEMO
// ===================================

console.log("=== Advanced TypeScript Concepts Demo ===\n");

/*
This file covers advanced TypeScript concepts that build upon
the basic types, aliases, interfaces, unions, and intersections.

TOPICS COVERED:
- Generics
- Conditional Types
- Mapped Types
- Template Literal Types
- Utility Types
- Index Signatures
- keyof operator
*/

// ===================================
// 1. GENERICS - BASIC
// ===================================

console.log("1. GENERICS - BASIC:");

// Generic function
function identity<T>(arg: T): T {
    return arg;
}

// Generic with multiple parameters
function pair<T, U>(first: T, second: U): [T, U] {
    return [first, second];
}

// Usage
const stringIdentity = identity<string>("hello");
const numberIdentity = identity<number>(42);
const booleanIdentity = identity<boolean>(true);

const stringNumberPair = pair<string, number>("age", 25);
const numberBooleanPair = pair<number, boolean>(100, true);

console.log("String identity:", stringIdentity);
console.log("Number identity:", numberIdentity);
console.log("String-Number pair:", stringNumberPair);
console.log("Number-Boolean pair:", numberBooleanPair);

// ===================================
// 2. GENERIC INTERFACES AND TYPES
// ===================================

console.log("\n2. GENERIC INTERFACES AND TYPES:");

// Generic interface
interface Container<T> {
    value: T;
    getValue(): T;
    setValue(value: T): void;
}

// Generic type
type Result<T, E = Error> = {
    success: boolean;
    data?: T;
    error?: E;
};

// Implementation
class Box<T> implements Container<T> {
    constructor(public value: T) { }

    getValue(): T {
        return this.value;
    }

    setValue(value: T): void {
        this.value = value;
    }
}

// Usage
const stringBox = new Box<string>("hello world");
const numberBox = new Box<number>(42);

const successResult: Result<string> = {
    success: true,
    data: "Operation completed"
};

const errorResult: Result<string> = {
    success: false,
    error: new Error("Something went wrong")
};

console.log("String box:", stringBox.getValue());
console.log("Number box:", numberBox.getValue());
console.log("Success result:", successResult);
console.log("Error result:", errorResult);

// ===================================
// 3. GENERIC CONSTRAINTS
// ===================================

console.log("\n3. GENERIC CONSTRAINTS:");

// Constraint with extends
interface Lengthwise {
    length: number;
}

function logLength<T extends Lengthwise>(arg: T): T {
    console.log(`Length: ${arg.length}`);
    return arg;
}

// Keyof constraint
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

// Usage
logLength("hello world");        // string has length
logLength([1, 2, 3, 4, 5]);     // array has length
// logLength(42);                // ❌ Error: number doesn't have length

const person = { name: "Alice", age: 30, email: "alice@example.com" };
const name = getProperty(person, "name");      // string
const age = getProperty(person, "age");        // number
// const invalid = getProperty(person, "invalid"); // ❌ Error: key doesn't exist

console.log("Person name:", name);
console.log("Person age:", age);

// ===================================
// 4. CONDITIONAL TYPES
// ===================================

console.log("\n4. CONDITIONAL TYPES:");

// Basic conditional type
type IsString<T> = T extends string ? true : false;

// More complex conditional type
type NonNullable<T> = T extends null | undefined ? never : T;

// Conditional type with infer
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

// Usage examples
type Test1 = IsString<string>;     // true
type Test2 = IsString<number>;     // false

type Test3 = NonNullable<string | null>;      // string
type Test4 = NonNullable<number | undefined>; // number

function getString(): string { return "hello"; }
function getNumber(): number { return 42; }

type StringReturn = ReturnType<typeof getString>; // string
type NumberReturn = ReturnType<typeof getNumber>; // number

console.log("Conditional types are resolved at compile time");

// ===================================
// 5. MAPPED TYPES
// ===================================

console.log("\n5. MAPPED TYPES:");

// Basic mapped type
type Readonly<T> = {
    readonly [P in keyof T]: T[P];
};

// Optional mapped type
type Optional<T> = {
    [P in keyof T]?: T[P];
};

// Transform mapped type
type Stringify<T> = {
    [P in keyof T]: string;
};

// Original type
type User = {
    id: number;
    name: string;
    email: string;
    age: number;
};

// Mapped types applied
type ReadonlyUser = Readonly<User>;
type OptionalUser = Optional<User>;
type StringifiedUser = Stringify<User>;

const readonlyUser: ReadonlyUser = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    age: 30
};

const optionalUser: OptionalUser = {
    name: "Bob"
    // Other fields are optional
};

const stringifiedUser: StringifiedUser = {
    id: "1",
    name: "Charlie",
    email: "charlie@example.com",
    age: "25"
};

console.log("Readonly user:", readonlyUser);
console.log("Optional user:", optionalUser);
console.log("Stringified user:", stringifiedUser);

// ===================================
// 6. TEMPLATE LITERAL TYPES
// ===================================

console.log("\n6. TEMPLATE LITERAL TYPES:");

// Basic template literal type
type Greeting = `Hello, ${string}!`;

// More specific template literals
type Color = "red" | "green" | "blue";
type Size = "small" | "medium" | "large";

type ColoredSize = `${Color}-${Size}`;

// Template literal with mapped types
type EventName<T extends string> = `on${Capitalize<T>}`;

type Events = "click" | "hover" | "focus";
type EventHandlers = EventName<Events>; // "onClick" | "onHover" | "onFocus"

// Usage
const greeting1: Greeting = "Hello, World!";
const greeting2: Greeting = "Hello, TypeScript!";

const colorSize: ColoredSize = "red-large";
const anotherColorSize: ColoredSize = "blue-small";

console.log("Greeting 1:", greeting1);
console.log("Greeting 2:", greeting2);
console.log("Color size:", colorSize);

// ===================================
// 7. UTILITY TYPES
// ===================================

console.log("\n7. UTILITY TYPES:");

// Built-in utility types
type UserInfo = {
    id: number;
    name: string;
    email: string;
    age: number;
    isActive: boolean;
};

// Partial - all properties optional
type PartialUser = Partial<UserInfo>;

// Required - all properties required
type RequiredUser = Required<UserInfo>;

// Pick - select specific properties
type UserNameEmail = Pick<UserInfo, "name" | "email">;

// Omit - exclude specific properties
type UserWithoutId = Omit<UserInfo, "id">;

// Record - create object with specific keys and values
type UserRoles = Record<"admin" | "user" | "guest", { permissions: string[] }>;

// Usage examples
const partialUser: PartialUser = {
    name: "Alice"
    // All other fields are optional
};

const nameEmail: UserNameEmail = {
    name: "Bob",
    email: "bob@example.com"
};

const newUser: UserWithoutId = {
    name: "Charlie",
    email: "charlie@example.com",
    age: 25,
    isActive: true
    // id is omitted
};

const roles: UserRoles = {
    admin: { permissions: ["read", "write", "delete"] },
    user: { permissions: ["read", "write"] },
    guest: { permissions: ["read"] }
};

console.log("Partial user:", partialUser);
console.log("Name email:", nameEmail);
console.log("New user:", newUser);
console.log("Roles:", roles);

// ===================================
// 8. INDEX SIGNATURES AND KEYOF
// ===================================

console.log("\n8. INDEX SIGNATURES AND KEYOF:");

// Index signature
interface StringDictionary {
    [key: string]: string | number | boolean;
}

// keyof operator
type UserKeys = keyof UserInfo; // "id" | "name" | "email" | "age" | "isActive"

// Using keyof with functions
function getUserProperty<T, K extends keyof T>(user: T, key: K): T[K] {
    return user[key];
}

// Advanced keyof usage
type UserStringKeys = {
    [K in keyof UserInfo]: UserInfo[K] extends string ? K : never;
}[keyof UserInfo]; // Keys where value is string

const dictionary: StringDictionary = {
    name: "Alice",
    age: 30,
    isActive: true,
    theme: "dark"
};

const userExample: UserInfo = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    age: 30,
    isActive: true
};

const userName = getUserProperty(userExample, "name");     // string
const userAge = getUserProperty(userExample, "age");       // number
const userEmail = getUserProperty(userExample, "email");   // string

console.log("Dictionary:", dictionary);
console.log("User name:", userName);
console.log("User age:", userAge);
console.log("User email:", userEmail);

// ===================================
// 9. DISCRIMINATED UNIONS WITH GENERICS
// ===================================

console.log("\n9. DISCRIMINATED UNIONS WITH GENERICS:");

// Generic discriminated union
interface Loading {
    status: "loading";
}

interface Success<T> {
    status: "success";
    data: T;
}

interface Failure {
    status: "error";
    error: string;
}

type AsyncState<T> = Loading | Success<T> | Failure;

// Type guard function
function isSuccess<T>(state: AsyncState<T>): state is Success<T> {
    return state.status === "success";
}

function isError<T>(state: AsyncState<T>): state is Failure {
    return state.status === "error";
}

// Usage
const loadingState: AsyncState<UserInfo> = { status: "loading" };

const successState: AsyncState<UserInfo> = {
    status: "success",
    data: userExample
};

const errorState: AsyncState<UserInfo> = {
    status: "error",
    error: "Failed to load user"
};

function handleAsyncState<T>(state: AsyncState<T>): void {
    switch (state.status) {
        case "loading":
            console.log("Loading...");
            break;
        case "success":
            console.log("Success:", state.data);
            break;
        case "error":
            console.log("Error:", state.error);
            break;
        default:
            const exhaustiveCheck: never = state;
            break;
    }
}

handleAsyncState(loadingState);
handleAsyncState(successState);
handleAsyncState(errorState);

// ===================================
// 10. PRACTICAL ADVANCED EXAMPLE
// ===================================

console.log("\n10. PRACTICAL ADVANCED EXAMPLE:");

// Advanced type system for API client
type HTTPMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

type APIEndpoint<TResponse, TRequest = void> = {
    method: HTTPMethod;
    url: string;
    request: TRequest;
    response: TResponse;
};

// Generic API client
class APIClient {
    async call<TResponse, TRequest = void>(
        endpoint: APIEndpoint<TResponse, TRequest>,
        ...[request]: TRequest extends void ? [] : [TRequest]
    ): Promise<TResponse> {
        // Simulate API call
        console.log(`Making ${endpoint.method} request to ${endpoint.url}`);
        if (request) {
            console.log("Request data:", request);
        }

        // Mock response
        return {} as TResponse;
    }
}

// Define API endpoints
const getUserEndpoint: APIEndpoint<UserInfo> = {
    method: "GET",
    url: "/api/users/:id",
    request: undefined as void,
    response: {} as UserInfo
};

const createUserEndpoint: APIEndpoint<UserInfo, Omit<UserInfo, "id">> = {
    method: "POST",
    url: "/api/users",
    request: {} as Omit<UserInfo, "id">,
    response: {} as UserInfo
};

// Usage
const apiClient = new APIClient();

// GET request (no request data needed)
apiClient.call(getUserEndpoint);

// POST request (request data required)
apiClient.call(createUserEndpoint, {
    name: "New User",
    email: "newuser@example.com",
    age: 25,
    isActive: true
});

console.log("Advanced API client example completed");

export { };