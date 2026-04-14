// ===================================
// TYPESCRIPT SPECIAL TYPES DEMO
// ===================================
export const specialTypesBasics = () => {

    console.log("=== TypeScript Special Types Demo ===\n");

    // ===================================
    // 1. ANY TYPE - Use with caution!
    // ===================================

    console.log("1. ANY TYPE:");

    // 'any' disables TypeScript checking - avoid when possible!
    // Its Criminal to use any type 💀💀
    let anyValue: any = 42;
    anyValue = "hello";        // ✅ Allowed
    anyValue = true;           // ✅ Allowed
    anyValue = { name: "John" }; // ✅ Allowed
    anyValue = [1, 2, 3];      // ✅ Allowed

    console.log("Any value can be anything:", anyValue);

    // Problem with 'any' - no type safety!
    // anyValue.nonExistentMethod(); // No error at compile time, but runtime error!

    // ===================================
    // 2. UNKNOWN TYPE - Safer than any
    // ===================================

    console.log("\n2. UNKNOWN TYPE:");

    let unknownValue: unknown = 42;
    unknownValue = "hello";    // ✅ Allowed
    unknownValue = true;       // ✅ Allowed

    // But you must check the type before using it!
    if (typeof unknownValue === "string") {
        console.log("Unknown value as string:", unknownValue.toUpperCase());
    }

    if (typeof unknownValue === "number") {
        console.log("Unknown value as number:", unknownValue * 2);
    }


    // ===================================
    // 3. NULL and UNDEFINED
    // ===================================

    console.log("\n3. NULL and UNDEFINED:");

    // NULL and UNDEFINED are two distinct primitive types in TypeScript
    // Both represent "absence of value" but with different meanings:

    // UNDEFINED: Variable declared but not assigned a value
    let undefinedVar: undefined = undefined;
    let implicitUndefined; // Type is 'any' but value is undefined
    console.log("Undefined variable:", undefinedVar);
    console.log("Implicitly undefined:", implicitUndefined);

    // NULL: Intentional absence of value (must be explicitly assigned)
    let nullVar: null = null;
    console.log("Null variable:", nullVar);

    // Key differences:
    // - undefined: "I don't know what this should be yet"
    // - null: "I know this should be empty/nothing"

    // In strict null checks (tsconfig: "strictNullChecks": true):
    // Variables are NOT nullable by default
    let strictString: string = "hello";
    // strictString = null;      // ❌ Error in strict mode
    // strictString = undefined; // ❌ Error in strict mode

    console.log("Strict string:", strictString);

    // UNION TYPES with null and undefined for optional values
    // Nullable types
    let nullableString: string | null = "hello";
    console.log("Initial nullable string:", nullableString);

    nullableString = null; // ✅ Allowed
    console.log("Nullable string after setting to null:", nullableString);

    // Optional types (can be undefined)
    let optionalString: string | undefined = "hello";
    optionalString = undefined; // ✅ Allowed
    console.log("Optional string:", optionalString);

    // Both null and undefined allowed
    let flexibleString: string | null | undefined = "hello";
    flexibleString = null;      // ✅ Allowed
    flexibleString = undefined; // ✅ Allowed
    console.log("Flexible string:", flexibleString);

    // NULLISH COALESCING OPERATOR (??) - ES2020 feature
    let userName: string | null = null;
    let displayName = userName ?? "Guest User"; // Use "Guest User" if userName is null/undefined
    console.log("Display name:", displayName);

    // OPTIONAL CHAINING (?.) - Safe property access
    interface User {
        name?: string;
        address?: {
            street?: string;
            city?: string;
        };
    }

    let user: User | null = { name: "John" };
    console.log("User city:", user?.address?.city ?? "No city provided");

    // TYPE GUARDS for null checking
    function processString(value: string | null | undefined): string {
        // Guard against null and undefined
        if (value == null) { // Checks both null and undefined
            return "No value provided";
        }

        // TypeScript now knows 'value' is definitely a string
        return value.toUpperCase();
    }

    console.log("Processed string:", processString(null));
    console.log("Processed string:", processString(undefined));
    console.log("Processed string:", processString("hello world"));

    // Reset for demonstration
    nullableString = "hello world";
    if (nullableString !== null) {
        console.log("Nullable string:", nullableString.toUpperCase());
    }



    // ===================================
    // 4. LITERAL TYPES
    // ===================================

    console.log("\n4. LITERAL TYPES:");

    // String literal types
    type Theme = "light" | "dark" | "auto";
    let currentTheme: Theme = "light";
    // currentTheme = "blue"; // ❌ Error: not assignable

    console.log("Current theme:", currentTheme);

    // Number literal types
    type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;
    let roll: DiceRoll = 4;
    console.log("Dice roll:", roll);

    // Boolean literal types
    type Success = true;
    type Failure = false;

    let isSuccess: Success = true;
    console.log("Operation success:", isSuccess);

}