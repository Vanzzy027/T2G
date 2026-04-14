// ===================================
// ES6 MODULES: IMPORT AND EXPORT
// ===================================

/*
ES6 Modules allow you to organize your code into separate files and share functionality
between them. This is essential for building scalable applications.

KEY CONCEPTS:
1. Export: Makes functions, classes, or variables available to other files
2. Import: Brings in functionality from other files
3. Module: A file that exports functionality
4. Default Export: One main export per file
5. Named Export: Multiple specific exports per file

BENEFITS:
- Code organization and reusability
- Better maintainability
- Dependency management
- Tree shaking (removing unused code)
- Namespace management
*/

// NOTE:  Enable ES6 modules in package.json
// "type": "module"

// ===================================
// 1. NAMED EXPORTS
// ===================================

// Export individual functions
export function add(a: number, b: number): number {
    return a + b;
}

export function subtract(a: number, b: number): number {
    return a - b;
}

export function multiply(a: number, b: number): number {
    return a * b;
}

// Export variables
export const PI = 3.14159;

// Export types/interfaces
export interface User {
    id: number;
    name: string;
    email: string;
}

export type UserRole = 'admin' | 'user' | 'guest';



// ===================================
// 2. DEFAULT EXPORT
// ===================================

// Calculator class as default export
class Calculator {
    private history: string[] = [];

    add(a: number, b: number): number {
        const result = a + b;
        this.history.push(`${a} + ${b} = ${result}`);
        return result;
    }

    subtract(a: number, b: number): number {
        const result = a - b;
        this.history.push(`${a} - ${b} = ${result}`);
        return result;
    }

    multiply(a: number, b: number): number {
        const result = a * b;
        this.history.push(`${a} * ${b} = ${result}`);
        return result;
    }

    divide(a: number, b: number): number {
        if (b === 0) throw new Error("Cannot divide by zero");
        const result = a / b;
        this.history.push(`${a} / ${b} = ${result}`);
        return result;
    }

    getHistory(): string[] {
        return [...this.history];
    }

    clearHistory(): void {
        this.history = [];
    }
}

// Default export - only one per file
export default Calculator;


// ===================================
// 4. RE-EXPORTS (Advanced)
// ===================================

// You can also re-export from other modules
// export { someFunction } from './other-module';
// export * from './utilities';

// ===================================
// IMPORT EXAMPLES (How to use these exports)
// ===================================

/*
// 1. IMPORTING NAMED EXPORTS
import { add, subtract, PI } from './1-export-import';
import { User, UserRole } from './1-export-import';

// 2. IMPORTING DEFAULT EXPORT
import Calculator from './1-export-import';

// 3. IMPORTING BOTH DEFAULT AND NAMED
import Calculator, { add, subtract, PI } from './1-export-import';

// 4. IMPORTING ALL NAMED EXPORTS
import * as MathUtils from './1-export-import';
// Usage: MathUtils.add(5, 3), MathUtils.PI

// 5. RENAMING IMPORTS
import { add as addition, subtract as subtraction } from './1-export-import';

// 6. IMPORTING FOR SIDE EFFECTS ONLY
import './1-export-import'; // Just runs the file, doesn't import anything






// ===================================
// BEST PRACTICES
// ===================================

/*
BEST PRACTICES FOR MODULES:

1. ONE MAIN PURPOSE PER MODULE
   - Each file should have a single responsibility
   - Group related functionality together

2. USE DESCRIPTIVE NAMES
   - Module names should clearly indicate their purpose
   - Function and class names should be self-explanatory

3. PREFER NAMED EXPORTS FOR UTILITIES
   - Use named exports for functions and constants
   - Makes it clear what you're importing

4. USE DEFAULT EXPORT FOR MAIN CLASS/COMPONENT
   - One main class or component per file
   - Import with a meaningful name

5. ORGANIZE IMPORTS
   - Third-party imports first
   - Local imports second
   - Group related imports together

6. AVOID DEEP NESTING
   - Keep import paths simple
   - Use index files for barrel exports

EXAMPLE FILE STRUCTURE:

src/
├── utils/
│   ├── math.ts          // Math utilities
│   ├── string.ts        // String utilities
│   └── index.ts         // Barrel exports
├── models/
│   ├── User.ts          // User class/interface
│   ├── Product.ts       // Product class/interface
│   └── index.ts         // Barrel exports
├── services/
│   ├── ApiService.ts    // API service class
│   ├── AuthService.ts   // Authentication service
│   └── index.ts         // Barrel exports
└── main.ts              // Main application file


*/
