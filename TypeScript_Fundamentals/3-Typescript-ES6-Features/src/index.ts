console.log("=== ES6 Modules Demo ===");
// =========================
//IMPORTING DEFAULT EXPORT
// =========================
import { add, subtract,PI } from "./1-es6-export-import/1-export-import.ts";

//importing  DEFAULT export
import calculateTax from "./1-es6-export-import/1-export-defaults.ts";

// =========================
// IMPORTING NAMED EXPORTS
// =========================

let sum:number = add(12,36)
// console.log("The Sum is: " + sum)
console.log(`The sum is ${sum}`)
console.log(`The Substraction is : ${subtract(50,30)}`)

let radius:number = 5;
console.log(`The Area of Circle is : ${PI * radius * radius}`)


//==============================
//  Then use it: default export 
// ===============================
console.log("Price: $100, Tax: 10% (default) →", calculateTax(100));
console.log("Price: $75, Tax: 12% (default) →", calculateTax(75,0.12));